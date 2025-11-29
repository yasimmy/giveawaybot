// src/commands/gend.js
const { hasGiveawayPermission } = require("../utils/validators");
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const { finishGiveaway } = require("../handlers/giveawayFinish");

// * Команда /gend - принудительно завершить розыгрыш

async function handleGend(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({
      content: "✕ У тебя нет прав для завершения розыгрышей.",
      ephemeral: true,
    });
  }

  const msgId = interaction.options.getString("message_id", true);
  const gw = getGiveawayById(msgId);

  if (!gw) {
    return interaction.reply({
      content: "✕ Розыгрыш с таким ID не найден.",
      ephemeral: true,
    });
  }

  if (gw.ended) {
    return interaction.reply({
      content: "⚠ Этот розыгрыш уже завершён.",
      ephemeral: true,
    });
  }

  updateGiveaway(msgId, { endTimestamp: Date.now() });

  const updatedGw = getGiveawayById(msgId);
  await finishGiveaway(updatedGw, interaction.client);

  return interaction.reply({
    content: "✩ Розыгрыш принудительно завершён.",
    ephemeral: true,
  });
}

module.exports = { handleGend };
