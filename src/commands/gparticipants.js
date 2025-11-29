const { getGiveawayById } = require("../utils/giveawayStorage");
const { EmbedBuilder } = require("discord.js");
const logger = require("../utils/logger");

/**
 * Команда /gparticipants - просмотр участников розыгрыша
 */
async function handleGparticipants(interaction) {
  const msgId = interaction.options.getString("message_id", true);
  const gw = getGiveawayById(msgId);

  if (!gw) {
    return interaction.reply({
      content: "✕ Розыгрыш с таким ID не найден.",
      ephemeral: true,
    });
  }

  const participantsCount = (gw.participants || []).length;

  if (participantsCount === 0) {
    return interaction.reply({
      content: "○ Никто не участвует в этом розыгрыше.",
      ephemeral: true,
    });
  }

  try {
    const guild = await interaction.client.guilds.fetch(gw.guildId).catch(() => null);
    if (!guild) {
      return interaction.reply({
        content: "✕ Сервер не найден.",
        ephemeral: true,
      });
    }

    // Разбиваем участников на блоки по 20
    const participantsPerPage = 20;
    const pages = [];

    for (let i = 0; i < participantsCount; i += participantsPerPage) {
      const chunk = (gw.participants || []).slice(i, i + participantsPerPage);
      const mentions = chunk.map((id) => `<@${id}>`).join(", ");

      const embed = new EmbedBuilder()
        .setTitle(`♡ ៸៸  . Участники розыгрыша (${participantsCount})`)
        .setDescription(
          [
            `╭━━━━━━━━━━━━ ♡ ━━━━━━━━━━━━╮`,
            `• ✩ • **﹕Приз﹕** ${gw.prize} ˊˎ-`,
            `• ✩ • **﹕Всего участников﹕** \`${participantsCount}\``,
            `╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`,
            `\n**Участники** (${Math.floor(i / participantsPerPage) + 1}/${Math.ceil(participantsCount / participantsPerPage)}):\n${mentions}`,
          ].join("\n")
        )
        .setColor("#505050")
        .setFooter({
          text: `Страница ${Math.floor(i / participantsPerPage) + 1} из ${Math.ceil(participantsCount / participantsPerPage)}`,
        })
        .setTimestamp();

      pages.push(embed);
    }

    logger.info(`Список участников розыгрыша "${gw.prize}": ${participantsCount} человек`);

    // Отправляем первую страницу
    return interaction.reply({
      embeds: [pages[0]],
      ephemeral: true,
    });
  } catch (err) {
    logger.error(`Ошибка в /gparticipants: ${err.message}`);
    return interaction.reply({
      content: "✕ Ошибка при получении списка участников.",
      ephemeral: true,
    });
  }
}

module.exports = { handleGparticipants };
