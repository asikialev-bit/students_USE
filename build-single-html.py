#!/usr/bin/env python3
"""
Сборщик автономного (однофайлового) HTML из модульного проекта.
Полезно, если нужно отправить ученику один .html-файл без интернета и хостинга.

Использование:
    python3 build-single-html.py          # соберёт dist/ege-all.html со всеми заданиями 1-12
    python3 build-single-html.py --task 8 # соберёт dist/ege-task-08.html только с заданием 8
"""
import argparse
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))


def read_text(rel_path: str) -> str:
    with open(os.path.join(ROOT, rel_path), "r", encoding="utf-8") as f:
        return f.read()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--task", type=int, help="Номер задания (1-12) для сборки отдельного файла")
    args = parser.parse_args()

    html = read_text("index.html")
    out_dir = os.path.join(ROOT, "dist")
    os.makedirs(out_dir, exist_ok=True)

    # Заменяем все локальные <script src="..."> на inline <script>
    def replace_script(match):
        src = match.group(1)
        if src.startswith("http"):
            return match.group(0)
        if args.task and src.startswith("data/task-") and not src.endswith(f"task-{args.task:02d}.js"):
            return ""
        content = read_text(src)
        if args.task and src == "config.js":
            content += f"\nwindow.EGE_CONFIG.defaultTask = {args.task};\n"
        return f"<script>\n{content}\n</script>"

    bundled = re.sub(r'<script\s+src="([^"]+)"></script>', replace_script, html)

    out_name = f"ege-task-{args.task:02d}.html" if args.task else "ege-all.html"
    out_path = os.path.join(out_dir, out_name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(bundled)

    print(f"Собран автономный файл: {out_path}")


if __name__ == "__main__":
    main()
