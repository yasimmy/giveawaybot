// src/designs/giveawayEmbed.js
const { EmbedBuilder } = require("discord.js");
const config = require("../config");

/**
 * Создаёт премиальный embed для активного розыгрыша
 */
function createActiveGiveawayEmbed(giveaway, interaction) {
  const { COLORS } = config;

  const extraCondition = giveaway.requiredRoleId
    ? `\n◻ Условие: роль <@&${giveaway.requiredRoleId}>`
    : "";

  const embed = new EmbedBuilder()
    .setTitle(`♡ ៸៸  . Начался розыгрыш!`)
    .setDescription(
      [
        `╭━━━━━━━━━━━━ ♡ ━━━━━━━━━━━━╮`,
        `• ✩ • **﹕Приз﹕** ${giveaway.prize} ˊˎ-`,
        `• ✩ • **﹕Победителей﹕** \`${giveaway.winnersCount}\``,
        `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
        "`Нажми «Участвовать», чтобы войти в список.`",
        `До конца осталось: <t:${Math.floor(giveaway.endTimestamp / 1000)}:R>`,
      ].join("\n")
    )
    .setColor('#505050')
    .setFooter({
      text: `Хост: ${interaction.user.tag}`,
      iconURL: interaction.user.displayAvatarURL(),
    })
    .setTimestamp();

  return embed;
}

/**
 * Создаёт embed для завершённого розыгрыша
 */
function createFinishedGiveawayEmbed(giveaway, winnersMention) {
  const { FRAMES, COLORS, EMOJI } = config;

  const embed = new EmbedBuilder()
    .setTitle(`♡ ៸៸  . РОЗЫГРЫШ ЗАВЕРШЁН`)
    .setDescription(
      [
        `╭━━━━━━━━━━━━ ♡ ━━━━━━━━━━━━╮`,
        `• ✩ • **﹕Приз﹕** ${giveaway.prize} ˊˎ-`,
        winnersMention
          ? `• ✩ • **﹕Победители﹕** ${winnersMention}`
          : `•  Никто не успел поучаствовать.`,
        `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
      ].join("\n")
    )
    .setColor(config.COLORS.SUCCESS)
    .setFooter({
      text: "Спасибо за участие!",
    })
    .setTimestamp();

  return embed;
}

module.exports = {
  createActiveGiveawayEmbed,
  createFinishedGiveawayEmbed,
};
