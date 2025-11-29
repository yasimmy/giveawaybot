// src/utils/winners.js
/**
 * Выбирает случайных победителей из списка участников
 */
function pickWinners(participants, winnersCount) {
  if (!participants || participants.length === 0) return [];

  const shuffled = [...participants].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(winnersCount, shuffled.length));
}

/**
 * Форматирует список победителей в упоминания
 */
function formatWinnersMentions(winnerIds) {
  if (!winnerIds || winnerIds.length === 0) {
    return null;
  }
  return winnerIds.map((id) => `<@${id}>`).join(", ");
}

module.exports = {
  pickWinners,
  formatWinnersMentions,
};
