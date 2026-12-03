// Конфигурация репетитора для тренажёра ЕГЭ
window.EGE_CONFIG = {
  // Название курса / подпись в шапке
  title: 'ЕГЭ Профиль · Тренажёр (Задания 1–12)',

  // URL веб-приложения Google Apps Script (см. backend/google-apps-script.js)
  // Если оставить пустым, результаты можно скопировать или отправить в Telegram вручную
  webhookUrl: 'https://script.google.com/macros/s/AKfycbytjok-2iU3uKHJoAlbdesxuFS5rVflNdjaewzX2Q8nXaxkgNNrTwFcu3T9EVgqFWeT/exec',

  // Ваш Telegram @username (без @) для кнопки «Отправить результат в ЛС»
  // (работает даже без бэкенда и Google Таблицы)
  tutorTelegram: '',

  // Режим по умолчанию:
  // 'practice' — тренировка (решения доступны сразу)
  // 'exam'     — домашнее задание (решения скрыты до нажатия «Завершить и отправить»)
  // Можно переопределить в URL: ?mode=exam или ?mode=practice
  defaultMode: 'exam',

  // Разрешить ли ученику самому переключать режим «ДЗ / Тренировка»
  // (false — кнопка скрыта, чтобы нельзя было подсмотреть решения)
  allowModeSwitch: false,

  // Задание по умолчанию (1..12). Можно переопределить в URL: ?task=8
  defaultTask: 1
};
