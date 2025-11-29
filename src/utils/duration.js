// src/utils/duration.js
/**
 * Парсит строку длительности в миллисекунды
 * Примеры: "10m", "1h", "2d", "30s"
 */
function parseDuration(str) {
  if (!str) return null;
  const match = str.match(/^(\d+)\s*(s|m|h|d)$/i);
  if (!match) return null;

  const value = Number(match[1]);
  const unit = match[2].toLowerCase();

  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return value * multipliers[unit];
}

/**
 * Форматирует оставшееся время красиво
 */
function formatRemaining(ms) {
  if (ms <= 0) return "закончен";

  let seconds = Math.floor(ms / 1000);
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  const minutes = Math.floor(seconds / 60);
  seconds %= 60;

  const parts = [];
  if (days) parts.push(`${days}д`);
  if (hours) parts.push(`${hours}ч`);
  if (minutes) parts.push(`${minutes}м`);
  if (!days && !hours && !minutes) parts.push(`${seconds}с`);

  return parts.join(" ");
}

module.exports = {
  parseDuration,
  formatRemaining,
};
