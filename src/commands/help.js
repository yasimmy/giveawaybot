const { EmbedBuilder } = require("discord.js");
const logger = require("../utils/logger");

async function handleHelp(interaction) {
  const embed = new EmbedBuilder()
    .setTitle(`♡ ៸៸  . Помощь`)    
    .setColor(0x1b1b2f)
    .setDescription([
      `╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮`,
      `• ✩ • ﹕ Список команд бота:`,
      `• ✩ • /gstart — Создать розыгрыш ˊˎ-`,
      `• ✩ • /gend — Завершить розыгрыш ˊˎ-`,
      `• ✩ • /greroll — Переролл победителей ˊˎ-`,
      `• ✩ • /glist — Список розыгрышей ˊˎ-`,
      `• ✩ • /gcancel — Отменить розыгрыш ˊˎ-`,
      `• ✩ • /gparticipants — Список участников ˊˎ-`,
      `• ✩ • /gextend — Продлить розыгрыш ˊˎ-`,
      `• ✩ • /gedit — Редактировать активный розыгрыш ˊˎ-`,
      `• ✩ • /autors — Авторы бота ˊˎ-`,
      `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
    ].join("\n"))
    .setFooter({ text: "• ✩ • ﹕ Пиши в поддержку, если нужно добавить фичи" });

  logger.command("help", interaction.user.username);
  return interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { handleHelp };
