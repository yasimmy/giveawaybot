// src/designs/listEmbed.js
const { EmbedBuilder } = require("discord.js");
const config = require("../config");

/**
 * Создаёт embed для списка розыгрышей
 */
function createListEmbed(giveaways) {
  const { COLORS } = config;
  const maxShown = 10;
  const toShow = giveaways.slice(0, maxShown);

  const lines = toShow.map((g, idx) => {
    const icon = g.ended ? `✩` : `○`;
    const when = g.ended
      ? `<t:${Math.floor(g.endTimestamp / 1000)}:f>`
      : `<t:${Math.floor(g.endTimestamp / 1000)}:R>`;
    return `${icon} \`#${idx + 1}\` • **${g.prize}**  |  ID: \`${g.messageId}\`\n   Статус: ${
      g.ended ? "завершён" : "активен"
    } • Окончание: ${when}`;
  });

  if (giveaways.length > maxShown) {
    lines.push(`\n…и ещё ${giveaways.length - maxShown} розыгрышей.`);
  }

  const embed = new EmbedBuilder()
    .setTitle(`✧ Список розыгрышей`)
    .setDescription(lines.join("\n\n"))
    .setColor(COLORS.PREMIUM);

  return embed;
}

module.exports = {
  createListEmbed,
};
