import { Telegraf, Markup } from 'telegraf';

const BOT_TOKEN = process.env.BOT_TOKEN;
const SUPPORT_URL = process.env.SUPPORT_URL || 'https://t.me/Geelifyz';
const BANNER_PHOTO = 'https://i.ibb.co/nqw1q1TG/1000004415.webp';

const bot = new Telegraf(BOT_TOKEN || 'MISSING_TOKEN');

const WELCOME_CAPTION = [
  'Привет! Добро пожаловать в наш Telegram Mini App.',
  '',
  'Что у нас есть:',
  '• Готовые аккаунты и пройденные верификации',
  '• Банковские решения и аккаунты бирж',
  '• Сопутствующие позиции для работы',
  '',
  'Открывай Mini App через кнопку внизу или пиши в техподдержку, если нужно уточнить наличие и детали.'
].join('\n');

const keyboard = Markup.inlineKeyboard([
  [Markup.button.url('Связаться с техподдержкой', SUPPORT_URL)]
]);

bot.start(async (ctx) => {
  try {
    await ctx.replyWithPhoto(BANNER_PHOTO, {
      caption: WELCOME_CAPTION,
      ...keyboard
    });
  } catch (photoErr) {
    console.error('Photo send failed, fallback to text:', photoErr?.message || photoErr);
    await ctx.reply(WELCOME_CAPTION, keyboard);
  }
});

export default async function handler(req, res) {
  if (!BOT_TOKEN) {
    return res.status(500).json({ ok: false, error: 'BOT_TOKEN is not configured' });
  }

  if (req.method !== 'POST') {
    return res.status(200).send('Bot webhook is running');
  }

  try {
    await bot.handleUpdate(req.body);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Webhook error:', err?.message || err);
    return res.status(200).json({ ok: false });
  }
}
