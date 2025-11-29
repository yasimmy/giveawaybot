// src/handlers/buttonHandler.js
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const { createInfoEmbed } = require("../designs/infoEmbed");
const logger = require("../utils/logger");

/**
 * Нажатие кнопки "Участвовать"
 */
async function handleJoin(interaction) {
  const messageId = interaction.customId.replace("gw_join_", "");
  const userId = interaction.user.id;

  const gw = getGiveawayById(messageId);

  if (!gw) {
    return interaction.reply({
      content: "✕ Этот розыгрыш не найден или уже удалён.",
      ephemeral: true,
    });
  }

  if (gw.ended) {
    return interaction.reply({
      content: "✕ Розыгрыш уже завершён.",
      ephemeral: true,
    });
  }

  const member = interaction.member;
  if (gw.requiredRoleId && !member.roles.cache.has(gw.requiredRoleId)) {
    return interaction.reply({
      content: `◻ Ты не можешь участвовать. Требуется роль <@&${gw.requiredRoleId}>`,
      ephemeral: true,
    });
  }

  if (gw.participants.includes(userId)) {
    return interaction.reply({
      content: "⚠ Ты уже участвуешь в этом розыгрыше.",
      ephemeral: true,
    });
  }

  updateGiveaway(messageId, {
    participants: [...gw.participants, userId],
  });

  logger.participantJoined(interaction.user.username, gw.participants.length + 1);

  return interaction.reply({
    content: `✧ Ты вошёл в список участников!\nСейчас участвуют: \`${gw.participants.length + 1}\` человек(а).`,
    ephemeral: true,
  });
}

/**
 * Нажатие кнопки "Инфо"
 */
async function handleInfo(interaction) {
  const messageId = interaction.customId.replace("gw_info_", "");
  const gw = getGiveawayById(messageId);

  if (!gw) {
    return interaction.reply({
      content: "✕ Этот розыгрыш не найден.",
      ephemeral: true,
    });
  }

  const infoEmbed = createInfoEmbed(gw);

  return interaction.reply({
    embeds: [infoEmbed],
    ephemeral: true,
  });
}

module.exports = { handleJoin, handleInfo };
