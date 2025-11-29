const { hasGiveawayPermission } = require("../utils/validators");
const { getGiveawayById, updateGiveaway } = require("../utils/giveawayStorage");
const auditManager = require("../utils/auditManager");
const logger = require("../utils/logger");

async function handleGcancel(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({
      content: "✕ У тебя нет прав для отмены розыгрыша.",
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

  if (gw.ended) {
    return interaction.reply({
      content: "⚠ Этот розыгрыш уже завершён.",
      ephemeral: true,
    });
  }

  // Пометить завершённым и отменённым
  updateGiveaway(msgId, { ended: true, canceled: true });

  // Попробуем отредактировать сообщение в канале
  const guild = await interaction.client.guilds.fetch(gw.guildId).catch(() => null);
  if (guild) {
    const channel = await guild.channels.fetch(gw.channelId).catch(() => null);
    if (channel && channel.isTextBased()) {
      try {
        const message = await channel.messages.fetch(gw.messageId).catch(() => null);
        if (message) {
          await message.edit({
            content: `• ✩ • ﹕ Розыгрыш отменён.`,
            embeds: [],
            components: [],
          });
        }

        const participants = gw.participants || [];
        const mentionList =
          participants.length > 0
            ? participants.slice(0, 10).map((id) => `<@${id}>`).join(" ")
            : null;

        await channel.send({
          content:
            participants.length > 0
              ? `• ✩ • ﹕ Розыгрыш **${gw.prize}** отменён. Уведомлены: ${
                  mentionList || `${participants.length} участников`
                }`
              : `○ Никто не участвовал — розыгрыш **${gw.prize}** отменён.`,
        });
      } catch (err) {
        logger.warn(
          `Не удалось отредактировать/оповестить канал: ${err.message}`
        );
      }
    }
  }

  // Логирование в audit-канал
  try {
    const auditCh = await auditManager.getOrCreateAuditChannel(
      interaction.client,
      interaction.guildId
    );
    if (auditCh)
      await auditCh.send({
        content: `• ✩ • ﹕ Розыгрыш отменён: **${gw.prize}** (ID: ${msgId})`,
      });
  } catch (err) {
    logger.warn(`Не удалось записать в audit: ${err.message}`);
  }

  return interaction.reply({
    content: "✩ Розыгрыш отменён.",
    ephemeral: true,
  });
}

module.exports = { handleGcancel };
