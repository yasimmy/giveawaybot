const { EmbedBuilder } = require("discord.js");
const logger = require("../utils/logger");

async function handleAutors(interaction) {
  const embed = new EmbedBuilder()
    .setTitle(`♡ ៸៸  . Авторы`)
    .setColor(0x0f0f1a)
    .setDescription([
      `╭━━━━━━━━━━━━ ✦ ━━━━━━━━━━━━╮`,
      `• ✩ • ﹕ t.me/webfxc ˊˎ-`,
      `• ✩ • ﹕ t.me/voinzvx ˊˎ-`,
      `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
    ].join("\n"))
    .setFooter({ text: "• ✩ • ﹕ Благодарности" });

  logger.command("autors", interaction.user.username);
  return interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { handleAutors };
