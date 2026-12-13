// Ares English v76 — günlük çalışma hatırlatması gönderici (Supabase Edge Function, verify_jwt: false)
// pg_cron her 10 dakikada bir çağırır. Saati gelmiş, o gün henüz gönderilmemiş ve o gün çalışılmamış
// aboneliklere Web Push gönderir. Gerekli gizli değerler: VAPID_PRIVATE_KEY (yönetici bildirimleriyle aynı çift).
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const VAPID_PUBLIC = Deno.env.get("VAPID_PUBLIC_KEY") ??
  "BBLD0TkAncexhOpXmjz8Lsu0xejD40ToZWkjSmVRM85LKfctiEibyJHLmPnEpYBg85VQlPyMdMnjMwAYDQtIM14";
const VAPID_PRIVATE = Deno.env.get("VAPID_PRIVATE_KEY") ?? "";
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") ?? "mailto:ares-english@example.com";
const APP = "https://eer2a2.github.io/ares-english/";

const MESSAGES = [
  (t: string) => `🎬 Bugünkü konuşma hazır: ${t}. 10 dakikan var mı?`,
  (t: string) => `${t} seni bekliyor. Kısa bir tur atalım mı?`,
  (t: string) => `Günün İngilizcesi: ${t}. Bir kez konuşman yeter.`,
  (t: string) => `10 dakika İngilizce konuş, zinciri kırma. Bugün: ${t}`,
];

function localNow(tz: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const g = (k: string) => parts.find((p) => p.type === k)?.value ?? "00";
  const hh = g("hour") === "24" ? "00" : g("hour");
  return { date: `${g("year")}-${g("month")}-${g("day")}`, minutes: Number(hh) * 60 + Number(g("minute")) };
}

Deno.serve(async () => {
  if (!VAPID_PRIVATE) return new Response(JSON.stringify({ error: "VAPID_PRIVATE_KEY yok" }), { status: 500 });
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC, VAPID_PRIVATE);
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: rows, error } = await sb.from("study_reminders").select("*").eq("enabled", true);
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });

  let sent = 0, skipped = 0, removed = 0;
  for (const r of rows ?? []) {
    let now;
    try { now = localNow(r.tz || "Europe/Istanbul"); } catch { now = localNow("Europe/Istanbul"); }
    const [h, m] = String(r.remind_time || "20:00").split(":").map(Number);
    const due = h * 60 + m;
    // Saati geldi mi? (3 saatlik pencere: cron bir süre çalışmazsa gece yarısı bildirim gitmesin)
    if (now.minutes < due || now.minutes > due + 180) continue;
    if (r.last_sent_date === now.date) continue;
    if (r.last_study_date === now.date) {           // bugün zaten çalıştı: gönderme, ama bugünü kapat
      await sb.from("study_reminders").update({ last_sent_date: now.date }).eq("endpoint", r.endpoint);
      skipped++; continue;
    }
    const title = r.next_title || "☕ Kafede sipariş";
    const day = Math.floor(Date.now() / 86400000);
    const payload = JSON.stringify({
      title: "Ares English",
      body: MESSAGES[day % MESSAGES.length](title),
      tag: "ares-daily-reminder",
      url: APP + "speaking.html?view=sahne",
    });
    try {
      await webpush.sendNotification({ endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth_key } }, payload, { TTL: 4 * 3600, urgency: "normal" });
      await sb.from("study_reminders").update({ last_sent_date: now.date }).eq("endpoint", r.endpoint);
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) { await sb.from("study_reminders").delete().eq("endpoint", r.endpoint); removed++; }
      else console.error("push error", code, (e as Error).message);
    }
  }
  return new Response(JSON.stringify({ sent, skipped, removed, checked: rows?.length ?? 0 }), { headers: { "Content-Type": "application/json" } });
});
