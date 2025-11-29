// src/utils/logger.js
/**
 * Система цветных логов для консоли
 * Использует ANSI цветовые коды и красивые Unicode оформления
 */

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m",
  brightRed: "\x1b[91m",
  brightGreen: "\x1b[92m",
  brightYellow: "\x1b[93m",
  brightBlue: "\x1b[94m",
  brightMagenta: "\x1b[95m",
  brightCyan: "\x1b[96m",
};

/**
 * Получить текущее время в формате HH:MM:SS
 */
function getTime() {
  const now = new Date();
  return now.toLocaleTimeString("ru-RU", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

/**
 * Форматировать сообщение лога
 */
function formatLog(prefix, message, color) {
  const time = getTime();
  return `${colors.dim}${time}${colors.reset} ${color}${prefix}${colors.reset} ${message}`;
}

const logger = {
  /**
   * Успех
   */
  success: (message) => {
    console.log(formatLog("✩", message, colors.brightGreen));
  },

  /**
   * Ошибка
   */
  error: (message) => {
    console.error(formatLog("✩", message, colors.brightRed));
  },

  /**
   * Предупреждение
   */
  warn: (message) => {
    console.warn(formatLog("✩", message, colors.brightYellow));
  },

  /**
   * Информация
   */
  info: (message) => {
    console.log(formatLog("➤", message, colors.brightBlue));
  },

  /**
   * Debug
   */
  debug: (message) => {
    console.log(formatLog("◇", message, colors.cyan));
  },

  /**
   * Старт
   */
  start: (message) => {
    console.log(formatLog("▶", message, colors.brightCyan));
  },

  /**
   * Команда
   */
  command: (commandName, userName) => {
    console.log(
      formatLog("✩", `/${commandName} от ${userName}`, colors.brightMagenta)
    );
  },

  /**
   * Кнопка
   */
  button: (buttonId, userName) => {
    console.log(
      formatLog("◇", `${buttonId} от ${userName}`, colors.brightCyan)
    );
  },

  /**
   * Модалка
   */
  modal: (modalId, userName) => {
    console.log(
      formatLog("◇", `${modalId} от ${userName}`, colors.brightYellow)
    );
  },

  /**
   * Розыгрыш создан
   */
  giveawayCreated: (prize, winnersCount) => {
    console.log(
      formatLog(
        "✩",
        `${prize} → ${winnersCount} победителей`,
        colors.brightMagenta
      )
    );
  },

  /**
   * Розыгрыш завершён
   */
  giveawayFinished: (prize, winnerCount) => {
    console.log(
      formatLog(
        "✩",
        `${prize} → ${winnerCount} победителей выбрано`,
        colors.brightGreen
      )
    );
  },

  /**
   * Участник присоединился
   */
  participantJoined: (userName, participantCount) => {
    console.log(
      formatLog("◇", `${userName} присоединился (${participantCount} всего)`, colors.brightCyan)
    );
  },

  /**
   * Заголовок
   */
  section: (title) => {
    console.log(`\n${colors.brightCyan}╭┈─── ˚ ˳ ⊹︶︶︶꒷︶︶︶︶︶꒷꒦ ˊˎ-${colors.reset}`);
    console.log(`${colors.brightCyan}╰┈➤• ✩ • ${colors.bright}${title}${colors.reset}`);
    console.log("");
  },

  /**
   * Статистика
   */
  stats: (label, value) => {
    console.log(formatLog("◇", `• ✩ • ﹕ ${label} → ${colors.brightGreen}${value}${colors.reset}`, colors.green));
  },

  /**
   * Время
   */
  time: (message, ms) => {
    console.log(formatLog("◇", `• ✩ • ﹕ ${message} → ${colors.brightYellow}${ms}ms${colors.reset}`, colors.yellow));
  },

  /**
   * Очистить консоль
   */
  clear: () => {
    console.clear();
    const header = `${colors.brightMagenta}
  ╭─────────────────────────────────────╮
  │    ✧ GIVEAWAY BOT ✧                │
  ╰─────────────────────────────────────╯${colors.reset}
`;
    console.log(header);
  },

  /**
   * Список
   */
  list: (title, items) => {
    console.log(`\n${colors.brightCyan}${title}${colors.reset}`);
    items.forEach((item) => {
      console.log(`${colors.cyan}• ✩ • ﹕ ${colors.reset}${item}`);
    });
    console.log("");
  },

  /**
   * Блок
   */
  block: (content) => {
    const lines = content.split("\n");
    console.log(`${colors.brightCyan}╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮${colors.reset}`);
    lines.forEach((line) => {
      console.log(`${colors.brightCyan}│${colors.reset} ${line}`);
    });
    console.log(`${colors.brightCyan}╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯${colors.reset}\n`);
  },
};

module.exports = logger;
