#!/usr/bin/env python3
"""Build data/teachers.json from data/raspisanie.json."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / "data" / "raspisanie.json"
target = ROOT / "data" / "teachers.json"
days = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"]

schedule = json.loads(source.read_text(encoding="utf-8"))
teachers = {}
for group, week in schedule.items():
    for day in days:
        for lesson in week.get(day, []):
            name = (lesson.get("teacher") or "").strip()
            if not name or name == "—":
                continue
            key = name.casefold()
            entry = teachers.setdefault(key, {"name": name, "lessons": []})
            entry["lessons"].append({
                "group": group,
                "day": day,
                "num": lesson.get("num"),
                "subject": lesson.get("subject", ""),
                "weeks": lesson.get("weeks", []),
            })

result = sorted(teachers.values(), key=lambda item: item["name"].casefold())
target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Written {len(result)} teachers to {target}")
