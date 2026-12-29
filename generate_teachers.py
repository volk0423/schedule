#!/usr/bin/env python3
"""Build data/teachers.json from data/raspisanie.json."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "data" / "raspisanie.json"
OUTPUT = ROOT / "data" / "teachers.json"

def main():
    with SOURCE.open("r", encoding="utf-8") as file:
        schedule = json.load(file)

    teachers = {}
    for group, days in schedule.items():
        for day, lessons in (days or {}).items():
            for lesson in lessons or []:
                teacher = str(lesson.get("teacher") or "").strip()
                if not teacher or teacher == "—":
                    continue
                subject = str(lesson.get("subject") or "Без названия").strip()
                teacher_data = teachers.setdefault(teacher, {"subjects": {}})
                subject_data = teacher_data["subjects"].setdefault(
                    subject, {"groups": [], "lessons": []}
                )
                if group not in subject_data["groups"]:
                    subject_data["groups"].append(group)
                subject_data["lessons"].append({
                    "group": group,
                    "day": day,
                    "pair": lesson.get("num"),
                    "room": lesson.get("room") or "—",
                    "weeks": lesson.get("weeks") or [],
                })

    for teacher_data in teachers.values():
        for subject_data in teacher_data["subjects"].values():
            subject_data["groups"].sort()
            subject_data["lessons"].sort(
                key=lambda item: (item["day"], item["pair"] or 0, item["group"])
            )

    with OUTPUT.open("w", encoding="utf-8") as file:
        json.dump(teachers, file, ensure_ascii=False, indent=2)
        file.write("\n")
    print(f"Готово: {OUTPUT} ({len(teachers)} преподавателей)")

if __name__ == "__main__":
    main()
