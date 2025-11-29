// src/handlers/giveawayFinish.js
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const { pickWinners, formatWinnersMentions } = require("../utils/winners");
const { createFinishedGiveawayEmbed } = require("../designs/giveawayEmbed");
const logger = require("../utils/logger");

/**
 * Завершает розыгрыш и объявляет победителей
 */
async function finishGiveaway(gw, client) {
  // Проверяем, уже ли завершён
  const stored = getGiveawayById(gw.messageId);
  if (!stored || stored.ended) return;

  // Обновляем статус
  updateGiveaway(gw.messageId, { ended: true });

  const guild = await client.guilds.fetch(gw.guildId).catch(() => null);
  if (!guild) return;

  const channel = await guild.channels.fetch(gw.channelId).catch(() => null);
  if (!channel || !channel.isTextBased()) return;

  // Получаем сообщение розыгрыша
  let message;
  try {
    message = await channel.messages.fetch(gw.messageId);
  } catch {
    message = null;
  }

  const winners = pickWinners(gw.participants, gw.winnersCount);
  const winnersMention = formatWinnersMentions(winners);

  // Обновляем embed на сообщении
  if (message) {
    const embed = createFinishedGiveawayEmbed(gw, winnersMention);

    await message.edit({
      embeds: [embed],
      components: [],
    });

    // Отправляем поздравление
    await channel.send({
      content:
        winners.length > 0
          ? `✧ Поздравляем, ${winnersMention}! Вы выиграли **${gw.prize}**!`
          : "◻ Никто не поучаствовал в розыгрыше.",
    });

    logger.giveawayFinished(gw.prize, winners.length);
  }
}

module.exports = { finishGiveaway };
