-- Ares English v76 — günlük çalışma hatırlatması
-- Abonelikler yalnızca güvenli fonksiyonlar (ares_reminder_save / ares_reminder_ping) üzerinden yazılır;
-- tabloya doğrudan erişim yok (RLS açık, politika yok). daily-reminder Edge Function'ı service role ile okur.

create table if not exists public.study_reminders (
  endpoint        text primary key,
  p256dh          text not null,
  auth_key        text not null,
  device_token    text,
  user_id         uuid,
  remind_time     text not null default '20:00',          -- 'HH:MM', cihazın yerel saati
  tz              text not null default 'Europe/Istanbul',
  enabled         boolean not null default true,
  next_title      text,                                    -- "☕ Kafede sipariş" gibi; bildirim metninde kullanılır
  last_study_date date,                                    -- o gün çalıştıysa bildirim gönderilmez
  last_sent_date  date,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
alter table public.study_reminders enable row level security;
revoke all on public.study_reminders from anon, authenticated;

create or replace function public.ares_reminder_save(
  p_token text, p_endpoint text, p_p256dh text, p_auth text,
  p_time text, p_tz text, p_enabled boolean
) returns text
language plpgsql security definer set search_path = public as $$
declare v_status text; v_tz text;
begin
  if p_endpoint is null or p_endpoint !~ '^https://' then return 'bad_endpoint'; end if;
  if p_time is null or p_time !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then return 'bad_time'; end if;
  v_tz := coalesce(nullif(p_tz,''),'Europe/Istanbul');
  if not exists (select 1 from pg_timezone_names where name = v_tz) then v_tz := 'Europe/Istanbul'; end if;

  if p_enabled then
    v_status := public.ares_check_device(p_token);
    if v_status is distinct from 'approved' then return 'not_approved'; end if;
  end if;

  insert into public.study_reminders(endpoint,p256dh,auth_key,device_token,user_id,remind_time,tz,enabled,updated_at)
  values (p_endpoint,p_p256dh,p_auth,p_token,auth.uid(),p_time,v_tz,p_enabled,now())
  on conflict (endpoint) do update set
    p256dh      = case when excluded.p256dh <> '-' then excluded.p256dh else study_reminders.p256dh end,
    auth_key    = case when excluded.auth_key <> '-' then excluded.auth_key else study_reminders.auth_key end,
    device_token= coalesce(excluded.device_token, study_reminders.device_token),
    user_id     = coalesce(excluded.user_id, study_reminders.user_id),
    remind_time = excluded.remind_time,
    tz          = excluded.tz,
    enabled     = excluded.enabled,
    updated_at  = now();
  return 'ok';
end $$;

create or replace function public.ares_reminder_ping(p_endpoint text, p_next_title text, p_studied boolean)
returns text
language plpgsql security definer set search_path = public as $$
begin
  update public.study_reminders set
    next_title      = coalesce(nullif(left(p_next_title,80),''), next_title),
    last_study_date = case when p_studied then (now() at time zone tz)::date else last_study_date end,
    updated_at      = now()
  where endpoint = p_endpoint;
  return case when found then 'ok' else 'missing' end;
end $$;

revoke all on function public.ares_reminder_save(text,text,text,text,text,text,boolean) from public;
revoke all on function public.ares_reminder_ping(text,text,boolean) from public;
grant execute on function public.ares_reminder_save(text,text,text,text,text,text,boolean) to anon, authenticated;
grant execute on function public.ares_reminder_ping(text,text,boolean) to anon, authenticated;
