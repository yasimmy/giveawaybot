// src/config.js
require("dotenv").config();
const path = require("path");

module.exports = {
  // Discord
  TOKEN: process.env.DISCORD_TOKEN,
  CLIENT_ID: process.env.CLIENT_ID,
  GUILD_ID: process.env.GUILD_ID,

  // Пути
  GIVEAWAYS_FILE: path.join(__dirname, "../giveaways.json"),
  DATA_DIR: path.join(__dirname, "../data"),

  // Интенты
  INTENTS: [
    "Guilds",
    "GuildMessages",
    "GuildMembers",
  ],

  // Цвета для embeds
  COLORS: {
    PREMIUM: 0x7d78b3,      // фиолетовый (активный)
    SUCCESS: 0x7d78b3,      // зелёный (завершён)
    ERROR: 0x7d78b3,        // красный
    INFO: 0x7d78b3,         // голубой
    WARNING: 0x7d78b3,      // жёлтый
  },

  // Unicode Symbols
  EMOJI: {
    GIVEAWAY: "✧",
    PRIZE: "◆",
    WINNERS: "✩",
    HOST: "◈",
    TIMER: "○",
    ROLE: "▪",
    PARTICIPANTS: "◎",
    SUCCESS: "✩",
    ERROR: "✕",
    INFO: "➤",
    LIST: "▪",
    REROLL: "⟲",
    CLOCK: "◷",
    CONFETTI: "✧",
    SAD: "▪",
    PREVIEW: "◇",
  },

  // Дизайн (рамки)
  FRAMES: {
    TOP: "╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮",
    BOTTOM: "╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯",
    MID: "├─────────────────────────────┤",
  },

  // Интервал проверки розыгрышей (в мс)
  CHECK_INTERVAL: 15 * 1000,
};
