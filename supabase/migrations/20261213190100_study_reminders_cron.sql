-- Her 10 dakikada bir daily-reminder fonksiyonunu çağırır (pg_cron + pg_net).
-- Yayınlanabilir (publishable) anahtar zaten herkese açık; fonksiyon yalnızca saati gelmiş hatırlatmaları gönderir
-- ve aynı gün ikinci kez göndermez, bu yüzden dışarıdan çağrılması zararsızdır.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.unschedule('ares-daily-reminder') where exists (select 1 from cron.job where jobname = 'ares-daily-reminder');
select cron.schedule('ares-daily-reminder', '*/10 * * * *', $$
  select net.http_post(
    url     := 'https://yedpdbsosaisalcnwcqv.supabase.co/functions/v1/daily-reminder',
    headers := jsonb_build_object('Content-Type','application/json','apikey','sb_publishable_jtT-XD3Ge97HkRNaUQydgw_VqSQdHt7'),
    body    := '{}'::jsonb,
    timeout_milliseconds := 25000
  );
$$);
