/**
 * Google Apps Script: запись заявок #ВЖВД600К в Google Таблицу + уведомление в Telegram.
 *
 * Колонки в 1-й строке Google Таблицы:
 * Дата и время | Имя | Телефон | Градация | Кто пригласил | Прозвонил
 */

const TELEGRAM_BOT_TOKEN = "ВСТАВЬТЕ_ТОКЕН_БОТА";
const TELEGRAM_CHAT_ID = "ВСТАВЬТЕ_CHAT_ID";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById("1_d6yIfPvkf6V4dy1rBGWIFzeSiUKTKBnCxpG2ISmxs0").getActiveSheet();

    // 1. Записываем строку в таблицу для HR
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("ru-RU"),
      data.name || "",
      data.phone || "",
      data.level || "",
      data.referrer || "Не указано",
      "Нет",
      "",
      ""
    ]);

    // 2. Уведомление в Telegram
    if (TELEGRAM_BOT_TOKEN !== "ВСТАВЬТЕ_ТОКЕН_БОТА") {
      const text =
        `🔥 Новая заявка #ВЖВД600К\n\n` +
        `👤 Имя: ${data.name}\n` +
        `📞 Телефон: ${data.phone}\n` +
        `🎯 Градация: ${data.level}\n` +
        `🤝 Кто пригласил: ${data.referrer}\n` +
        `⏰ Время: ${data.timestamp}`;

      UrlFetchApp.fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text
        })
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
