// src/commands/glist.js
const { loadGiveaways } = require("../utils/giveawayStorage");
const { createListEmbed } = require("../designs/listEmbed");

/**
 * Команда /glist - список розыгрышей
 */
async function handleGlist(interaction) {
  const status = interaction.options.getString("status") || "active";
  const giveaways = loadGiveaways();

  let filtered = giveaways;
  if (status === "active") filtered = giveaways.filter((g) => !g.ended);
  if (status === "ended") filtered = giveaways.filter((g) => g.ended);

  if (filtered.length === 0) {
    return interaction.reply({
      content:
        status === "active"
        ? "○ Сейчас нет активных розыгрышей."
          : "○ Розыгрышей с таким статусом нет.",
      ephemeral: true,
    });
  }

  const embed = createListEmbed(filtered);

  return interaction.reply({
    embeds: [embed],
    ephemeral: true,
  });
}

module.exports = { handleGlist };
