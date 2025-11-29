const { EmbedBuilder } = require("discord.js");

async function handleGautors(interaction) {
  const embed = new EmbedBuilder()
    .setTitle("♡ ៸៸  . АВТОРЫ ПРОЕКТА")
    .setColor("#1a1a2e")
    .setDescription(
      `╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮\n` +
      `• ✩ • ﹕ Команда разработчиков\n` +
      `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`
    )
    .addFields(
      {
        name: "✧ webfxc",
        value: "• ✩ • ﹕ Telegram: [t.me/webfxc](https://t.me/webfxc) ˊˎ-",
        inline: false,
      },
      {
        name: "✧ voinzvx",
        value: "• ✩ • ﹕ Telegram: [t.me/voinzvx](https://t.me/voinzvx) ˊˎ-",
        inline: false,
      }
    )
    .setFooter({
      text: "ˊˎ- Спасибо за использование Giveaway Bot!",
    })
    .setTimestamp();

  return interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { handleGautors };
