# Расписание

## Страницы
- `index.html` — расписание групп.
- `teachers.html` — поиск по преподавателям, предметам, группам и дням.
- `admin.html` — редактор расписания через Supabase Auth.

## Подключение Supabase
1. В Supabase → SQL Editor выполни SQL из `supabase/schema.sql` (если таблицы и политики ещё не созданы).
2. В Supabase → Authentication → Users создай/используй учётную запись администратора.
3. UUID администратора должен присутствовать в `public.schedule_admins`.
4. В `config.js` укажи Project URL и публичный Publishable key (или legacy anon key). Не используй secret/service_role key.

Таблица `schedule_data` хранит расписание целиком в JSONB. RLS разрешает публичное чтение и запись только пользователям, внесённым в `schedule_admins`. Если таблица пока пустая, войди в `admin.html` и нажми «Сохранить расписание», чтобы перенести исходные данные из `data/raspisanie.json`.
