const { EmbedBuilder } = require("discord.js");

async function handleGhelp(interaction) {
  const embed = new EmbedBuilder()
    .setTitle("♡ ៸៸  . СПРАВКА ПО КОМАНДАМ")
    .setColor("#1a1a2e")
    .setDescription(
      `╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮\n` +
      `• ✩ • ﹕ Приватные розыгрыши\n` +
      `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`
    )
    .addFields(
      {
        name: "✧ /gstart",
        value: "• ✩ • ﹕ Открыть модальное окно для создания розыгрыша ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /gend [message_id]",
        value: "• ✩ • ﹕ Принудительно завершить розыгрыш ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /greroll [message_id]",
        value: "• ✩ • ﹕ Переролл: выбрать новых победителей ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /gcancel [message_id]",
        value: "• ✩ • ﹕ Отменить розыгрыш и уведомить участников ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /gextend [message_id] [duration]",
        value: "• ✩ • ﹕ Продлить розыгрыш (10m, 1h, 2d и т.д.) ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /gedit [message_id] [prize] [winners] [role]",
        value: "• ✩ • ﹕ Редактировать активный розыгрыш ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /glist [status]",
        value: "• ✩ • ﹕ Список всех розыгрышей (active/ended/all) ˊˎ-",
        inline: false,
      },
      {
        name: "✧ /gparticipants [message_id]",
        value: "• ✩ • ﹕ Показать список участников розыгрыша ˊˎ-",
        inline: false,
      }
    )
    .setFooter({ text: "ˊˎ- Требуется право Manage Guild для управления розыгрышами" })
    .setTimestamp();

  return interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { handleGhelp };
