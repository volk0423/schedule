# Расписание

## Страницы
- `index.html` — расписание групп.
- `teachers.html` — поиск по преподавателям, предметам, группам и дням.
- `admin.html` — защищённый редактор расписания через Supabase Auth.

## Подключение Supabase
1. В Supabase → SQL Editor выполни файл `supabase/schema.sql`.
2. В Supabase → Authentication → Users создай/используй учётную запись администратора.
3. Скопируй UUID этого пользователя и выполни SQL:
   `insert into public.schedule_admins (user_id) values ('UUID_ПОЛЬЗОВАТЕЛЯ');`
4. В `config.js` укажи Project URL и публичный Publishable key (или legacy anon key). Не используй secret/service_role key.
5. Открой `admin.html`, войди с email и паролем Auth-пользователя. Если запись `schedule_data` ещё не создана, редактор загрузит исходные данные из `data/raspisanie.json`; нажми «Сохранить расписание» для первой публикации в Supabase.

Таблица `schedule_data` хранит расписание целиком в JSONB. RLS разрешает публичное чтение и запись только пользователям, внесённым в `schedule_admins`.

## Локальная генерация каталога преподавателей
`python scripts/generate_teachers.py`
