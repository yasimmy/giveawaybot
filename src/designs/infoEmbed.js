// src/designs/infoEmbed.js
const { EmbedBuilder } = require("discord.js");
const config = require("../config");
const { formatRemaining } = require("../utils/duration");

/**
 * Создаёт информационный embed о розыгрыше
 */
function createInfoEmbed(giveaway) {
  const { COLORS } = config;
  const now = Date.now();
  const remainingMs = giveaway.endTimestamp - now;

  const remainingText = giveaway.ended
    ? "завершён"
    : `${formatRemaining(remainingMs)} ( <t:${Math.floor(giveaway.endTimestamp / 1000)}:R> )`;

  const participantsCount = giveaway.participants.length;
  const preview = giveaway.participants
    .slice(0, 10)
    .map((id) => `<@${id}>`)
    .join(", ") || "— пока никто не участвует";

  const infoEmbed = new EmbedBuilder()
    .setTitle(`Информация о розыгрыше`)
    .setColor(giveaway.ended ? COLORS.SUCCESS : COLORS.PREMIUM)
    .addFields(
      { name: `♡ ៸៸  . Приз`, value: giveaway.prize, inline: true },
      { name: `♡ ៸៸  . Победителей`, value: giveaway.winnersCount.toString(), inline: true },
      {
        name: `♡ ៸៸  . Хост`,
        value: giveaway.hostId ? `<@${giveaway.hostId}>` : "—",
        inline: true,
      },
      {
        name: `♡ ៸៸  . Статус`,
        value: giveaway.ended ? `• Завершён` : `• Активен`,
        inline: true,
      },
      {
        name: `♡ ៸៸  . Осталось / Завершён`,
        value: remainingText,
        inline: true,
      },
      {
        name: `♡ ៸៸  . Участников`,
        value: `Всего: **${participantsCount}**`,
        inline: true,
      },
      {
        name: `♡ ៸៸  . Превью участников`,
        value: preview,
      }
    )
    .setFooter({ text: `ID сообщения: ${giveaway.messageId}` });

  if (giveaway.requiredRoleId) {
    infoEmbed.addFields({
      name: `♡ ៸៸  .  Условие`,
      value: `Требуется роль: <@&${giveaway.requiredRoleId}>`,
      inline: true,
    });
  }

  return infoEmbed;
}

module.exports = {
  createInfoEmbed,
};
