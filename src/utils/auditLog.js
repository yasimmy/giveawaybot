const { EmbedBuilder } = require("discord.js");

/**
 * Логирует события гивавея в audit-канал
 */
async function logGiveawayEvent(client, guildId, eventType, details = {}) {
  try {
    const guild = await client.guilds.fetch(guildId).catch(() => null);
    if (!guild) return;

    // Получаем или создаём категорию логов
    let logsCategory = guild.channels.cache.find(
      (ch) => ch.isCategory() && ch.name === "📋-гивавей-логи"
    );

    if (!logsCategory) {
      logsCategory = await guild.channels.create({
        name: "📋-гивавей-логи",
        type: 4, // Category
        permissionOverwrites: [
          {
            id: guild.id,
            deny: ["ViewChannel"],
          },
        ],
      });
    }

    // Получаем или создаём канал audit-логов
    let auditChannel = guild.channels.cache.find(
      (ch) =>
        ch.parentId === logsCategory.id &&
        ch.name === "audit-логи" &&
        ch.isTextBased()
    );

    if (!auditChannel) {
      auditChannel = await guild.channels.create({
        name: "audit-логи",
        type: 0, // Text
        parent: logsCategory.id,
        permissionOverwrites: [
          {
            id: guild.id,
            deny: ["ViewChannel"],
          },
        ],
      });
    }

    // Формируем embed в зависимости от типа события
    let embed;

    switch (eventType) {
      case "giveaway_created":
        embed = new EmbedBuilder()
          .setTitle("✩ Розыгрыш создан")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.prize, inline: false },
            {
              name: "• ✩ • Победителей",
              value: `\`${details.winnersCount}\``,
              inline: true,
            },
            {
              name: "• ✩ • Заканчивается",
              value: `<t:${Math.floor(details.endTimestamp / 1000)}:R>`,
              inline: true,
            },
            {
              name: "• ✩ • Хост",
              value: `<@${details.hostId}>`,
              inline: true,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      case "giveaway_ended":
        embed = new EmbedBuilder()
          .setTitle("✩ Розыгрыш завершён")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.prize, inline: false },
            {
              name: "• ✩ • Участников",
              value: `\`${details.participantsCount}\``,
              inline: true,
            },
            {
              name: "• ✩ • Победителей",
              value: `\`${details.winnersCount}\``,
              inline: true,
            },
            {
              name: "• ✩ • Победители",
              value: details.winners || "Никто",
              inline: false,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      case "giveaway_cancelled":
        embed = new EmbedBuilder()
          .setTitle("✕ Розыгрыш отменён")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.prize, inline: false },
            {
              name: "• ✩ • Отменил",
              value: `<@${details.cancelledBy}>`,
              inline: true,
            },
            {
              name: "• ✩ • Участников",
              value: `\`${details.participantsCount}\``,
              inline: true,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      case "giveaway_extended":
        embed = new EmbedBuilder()
          .setTitle("➤ Розыгрыш продлён")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.prize, inline: false },
            {
              name: "• ✩ • На время",
              value: details.addedTime,
              inline: true,
            },
            {
              name: "• ✩ • Новое окончание",
              value: `<t:${Math.floor(details.newEndTimestamp / 1000)}:R>`,
              inline: true,
            },
            {
              name: "• ✩ • Продлил",
              value: `<@${details.extendedBy}>`,
              inline: true,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      case "giveaway_rerolled":
        embed = new EmbedBuilder()
          .setTitle("◇ Розыгрыш переролл")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.prize, inline: false },
            {
              name: "• ✩ • Новые победители",
              value: details.winners || "Никто",
              inline: false,
            },
            {
              name: "• ✩ • Переролл сделал",
              value: `<@${details.rerolledBy}>`,
              inline: true,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      case "giveaway_edited":
        embed = new EmbedBuilder()
          .setTitle("▶ Розыгрыш отредактирован")
          .setColor("#505050")
          .addFields(
            { name: "• ✩ • Приз", value: details.newPrize || details.prize, inline: false },
            {
              name: "• ✩ • Что изменилось",
              value: details.changedFields || "Неизвестно",
              inline: false,
            },
            {
              name: "• ✩ • Редактировал",
              value: `<@${details.editedBy}>`,
              inline: true,
            },
            {
              name: "• ✩ • ID сообщения",
              value: `\`${details.messageId}\``,
              inline: false,
            }
          );
        break;

      default:
        return;
    }

    embed.setTimestamp();
    await auditChannel.send({ embeds: [embed] });
  } catch (err) {
    console.error(`❌ Ошибка логирования события: ${err.message}`);
  }
}

module.exports = { logGiveawayEvent };
