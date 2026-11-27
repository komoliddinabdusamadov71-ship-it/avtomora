export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_OWNER_CHAT_ID;

  try {
    const payload = JSON.parse(event.body || '{}');
    if (!token || !chatId) {
      return {
        statusCode: 200,
        body: JSON.stringify({ ok: true, mode: 'stored_only' }),
      };
    }

    const lines = [
      '🚘 <b>AVTOMORA SAYTIDAN YANGI ARIZA!</b>',
      '',
      `👤 <b>Ism:</b> ${payload.name || 'Noma’lum'}`,
      `📞 <b>Telefon:</b> ${payload.phone || '-'}`,
      payload.car ? `🚗 <b>Model:</b> ${payload.car}` : null,
      payload.color ? `🎨 <b>Rang:</b> ${payload.color}` : null,
      payload.payMode ? `💳 <b>Rejim:</b> ${payload.payMode}` : null,
      payload.branch ? `📍 <b>Filial:</b> ${payload.branch}` : null,
      payload.date ? `📅 <b>Sana:</b> ${payload.date}` : null,
      payload.topic ? `📌 <b>Mavzu:</b> ${payload.topic}` : null,
      payload.note ? `📝 <b>Izoh:</b> ${payload.note}` : null,
    ].filter(Boolean);

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'HTML',
      }),
    });

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: err.message }),
    };
  }
}
