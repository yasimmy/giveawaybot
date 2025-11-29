const { hasGiveawayPermission } = require("../utils/validators");
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const { createActiveGiveawayEmbed } = require("../designs/giveawayEmbed");
const auditManager = require("../utils/auditManager");
const logger = require("../utils/logger");

async function handleGedit(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({ content: "✕ У тебя нет прав для редактирования.", ephemeral: true });
  }

  const msgId = interaction.options.getString("message_id", true);
  const newPrize = interaction.options.getString("prize", false);
  const winners = interaction.options.getInteger("winners", false);
  const role = interaction.options.getRole("role", false);

  const gw = getGiveawayById(msgId);
  if (!gw) return interaction.reply({ content: "✕ Розыгрыш не найден.", ephemeral: true });

  const updates = {};
  if (newPrize) updates.prize = newPrize;
  if (typeof winners === "number" && winners > 0) updates.winnersCount = winners;
  if (role) updates.requiredRoleId = role.id;

  updateGiveaway(msgId, updates);

  // Обновить сообщение
  try {
    const guild = await interaction.client.guilds.fetch(gw.guildId).catch(() => null);
    if (guild) {
      const channel = await guild.channels.fetch(gw.channelId).catch(() => null);
      if (channel && channel.isTextBased()) {
        const message = await channel.messages.fetch(gw.messageId).catch(() => null);
        if (message) {
          const updated = Object.assign({}, gw, updates);
          const embed = createActiveGiveawayEmbed(updated, interaction);
          await message.edit({ embeds: [embed] });
        }
      }
    }
  } catch (err) {
    logger.warn(`Не удалось обновить сообщение: ${err.message}`);
  }

  try {
    const auditCh = await auditManager.getOrCreateAuditChannel(interaction.client, interaction.guildId);
    if (auditCh) await auditCh.send({ content: `• ✩ • ﹕ Розыгрыш отредактирован: **${updates.prize || gw.prize}** (ID: ${msgId})` });
  } catch (err) {
    logger.warn(`Не удалось записать в audit: ${err.message}`);
  }

  return interaction.reply({ content: "✩ Розыгрыш обновлён.", ephemeral: true });
}

module.exports = { handleGedit };
