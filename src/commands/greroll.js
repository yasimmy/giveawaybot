// src/commands/greroll.js
const { hasGiveawayPermission } = require("../utils/validators");
const { getGiveawayById } = require("../utils/giveawayStorage");
const { pickWinners, formatWinnersMentions } = require("../utils/winners");
const logger = require("../utils/logger");

/**
 * Команда /greroll - переролл розыгрыша (новые победители)
 */
async function handleGreroll(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({
      content: "✕ У тебя нет прав для переролла.",
      ephemeral: true,
    });
  }

  const msgId = interaction.options.getString("message_id", true);
  const gw = getGiveawayById(msgId);

  if (!gw) {
    return interaction.reply({
      content: "✕ Розыгрыш не найден.",
      ephemeral: true,
    });
  }

  if (!gw.ended) {
    return interaction.reply({
      content: "⚠ Этот розыгрыш ещё не завершён.",
      ephemeral: true,
    });
  }

  const guild = await interaction.client.guilds.fetch(gw.guildId).catch(() => null);
  if (!guild) {
    return interaction.reply({
      content: "✕ Сервер не найден.",
      ephemeral: true,
    });
  }

  const channel = await guild.channels.fetch(gw.channelId).catch(() => null);
  if (!channel || !channel.isTextBased()) {
    return interaction.reply({
      content: "✕ Канал розыгрыша не найден.",
      ephemeral: true,
    });
  }

  const newWinners = pickWinners(gw.participants, gw.winnersCount);
  const mention = formatWinnersMentions(newWinners) || "никого ▪";

  await channel.send({
    content: `**Реролл!** Новый(е) победитель(и) розыгрыша **${gw.prize}**:\n${mention}`,
  });

  return interaction.reply({
    content: "✩ Переролл выполнен.",
    ephemeral: true,
  });
}

module.exports = { handleGreroll };
