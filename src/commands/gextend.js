const { hasGiveawayPermission } = require("../utils/validators");
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const { parseDuration } = require("../utils/duration");
const { createActiveGiveawayEmbed } = require("../designs/giveawayEmbed");
const auditManager = require("../utils/auditManager");
const logger = require("../utils/logger");

async function handleGextend(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({ content: "✕ У тебя нет прав для продления.", ephemeral: true });
  }

  const msgId = interaction.options.getString("message_id", true);
  const durationStr = interaction.options.getString("duration", true);

  const ms = parseDuration(durationStr);
  if (!ms) return interaction.reply({ content: "✕ Неверный формат длительности.", ephemeral: true });

  const gw = getGiveawayById(msgId);
  if (!gw) return interaction.reply({ content: "✕ Розыгрыш не найден.", ephemeral: true });
  if (gw.ended) return interaction.reply({ content: "✕ Розыгрыш уже завершён.", ephemeral: true });

  const newEnd = (gw.endTimestamp || Date.now()) + ms;
  updateGiveaway(msgId, { endTimestamp: newEnd });

  // Обновить сообщение embed
  try {
    const guild = await interaction.client.guilds.fetch(gw.guildId).catch(() => null);
    if (guild) {
      const channel = await guild.channels.fetch(gw.channelId).catch(() => null);
      if (channel && channel.isTextBased()) {
        const message = await channel.messages.fetch(gw.messageId).catch(() => null);
        if (message) {
          const embed = createActiveGiveawayEmbed(Object.assign({}, gw, { endTimestamp: newEnd }), interaction);
          await message.edit({ embeds: [embed] });
        }
      }
    }
  } catch (err) {
    logger.warn(`Не удалось обновить сообщение: ${err.message}`);
  }

  // Лог
  try {
    const auditCh = await auditManager.getOrCreateAuditChannel(interaction.client, interaction.guildId);
    if (auditCh) await auditCh.send({ content: `• ✩ • ﹕ Розыгрыш продлён: **${gw.prize}** на ${durationStr} (ID: ${msgId})` });
  } catch (err) {
    logger.warn(`Не удалось записать в audit: ${err.message}`);
  }

  return interaction.reply({ content: `✩ Розыгрыш продлён на ${durationStr}.`, ephemeral: true });
}

module.exports = { handleGextend };
