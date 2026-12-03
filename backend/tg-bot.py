"""
Минимальный Telegram-бот для запуска тренажёра ЕГЭ как Mini App.
Позволяет ученику выбрать нужное задание (№1–№12) прямо в меню бота.

Установка:
    pip install aiogram
Запуск:
    BOT_TOKEN="..." WEBAPP_URL="https://username.github.io/ege-trainer/" python3 backend/tg-bot.py
"""
import asyncio
import os
from aiogram import Bot, Dispatcher, types
from aiogram.filters import CommandStart
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton, WebAppInfo

BOT_TOKEN = os.getenv("BOT_TOKEN", "ВСТАВЬТЕ_ТОКЕН_БОТА")
WEBAPP_URL = os.getenv("WEBAPP_URL", "https://username.github.io/ege-trainer/")

TASKS = [
    (1, "№1 Планиметрия"),
    (2, "№2 Векторы"),
    (3, "№3 Стереометрия"),
    (4, "№4 Вероятность (база)"),
    (5, "№5 Вероятность (сложн.)"),
    (6, "№6 Уравнения"),
    (7, "№7 Преобразования"),
    (8, "№8 Производная"),
    (9, "№9 Прикладные"),
    (10, "№10 Текстовые"),
    (11, "№11 Графики"),
    (12, "№12 Экстремумы"),
]

dp = Dispatcher()


@dp.message(CommandStart())
async def cmd_start(message: types.Message):
    rows = []
    for i in range(0, len(TASKS), 2):
        row = []
        for num, title in TASKS[i:i + 2]:
            url = f"{WEBAPP_URL}?task={num}&mode=exam"
            row.append(InlineKeyboardButton(text=title, web_app=WebAppInfo(url=url)))
        rows.append(row)

    keyboard = InlineKeyboardMarkup(inline_keyboard=rows)
    await message.answer(
        "Привет! Выбери задание ЕГЭ для решения (режим ДЗ):",
        reply_markup=keyboard,
    )


async def main():
    bot = Bot(token=BOT_TOKEN)
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
