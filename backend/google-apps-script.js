/**
 * Google Apps Script для автоматического приёма результатов из тренажёра ЕГЭ.
 *
 * Как подключить (бесплатно, за 3 минуты):
 * 1. Создайте новую Google Таблицу (sheets.new).
 * 2. Откройте: Расширения -> Apps Script.
 * 3. Вставьте этот код вместо шаблонного.
 * 4. (По желанию) Укажите TG_BOT_TOKEN и TG_CHAT_ID, чтобы получать уведомления в Telegram.
 * 5. Нажмите: Начать развертывание -> Новое развертывание -> Веб-приложение.
 *    - Выполнять от имени: Меня
 *    - У кого есть доступ: Все (Anyone)
 * 6. Скопируйте URL веб-приложения и вставьте его в config.js (поле webhookUrl).
 */

const TG_BOT_TOKEN = ''; // Например: '123456:ABC-DEF...'
const TG_CHAT_ID = '';   // Ваш Telegram ID (узнать можно у @userinfobot)

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Дата и время',
        'Ученик',
        'Telegram ID',
        'Username',
        'Задание №',
        'Тема',
        'Режим',
        'Верно',
        'Всего',
        'Процент',
        'Время (сек)',
        'Ошибки (№ задач)'
      ]);
      sheet.getRange(1, 1, 1, 12).setFontWeight('bold');
    }

    const wrongStr = (data.wrongIds && data.wrongIds.length > 0)
      ? data.wrongIds.join(', ')
      : 'Нет';

    sheet.appendRow([
      new Date(),
      data.studentName || 'Без имени',
      data.telegramId || '',
      data.telegramUsername ? '@' + data.telegramUsername : '',
      data.taskNumber,
      data.taskTitle || '',
      data.mode || 'practice',
      data.correct,
      data.total,
      data.percent + '%',
      data.durationSec || 0,
      wrongStr
    ]);

    if (TG_BOT_TOKEN && TG_CHAT_ID) {
      sendTelegramNotification(data, wrongStr);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendTelegramNotification(data, wrongStr) {
  const mins = Math.floor((data.durationSec || 0) / 60);
  const secs = (data.durationSec || 0) % 60;
  const text =
    `📊 *Новый результат ЕГЭ*\n` +
    `👤 Ученик: ${data.studentName}\n` +
    `📘 Задание ${data.taskNumber} (${data.taskTitle})\n` +
    `✅ Результат: *${data.correct} из ${data.total}* (${data.percent}%)\n` +
    `❌ Ошибки: ${wrongStr}\n` +
    `⏱ Время: ${mins} мин ${secs} сек`;

  const url = `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`;
  UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text: text,
      parse_mode: 'Markdown'
    })
  });
}
