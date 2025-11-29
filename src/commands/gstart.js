// src/commands/gstart.js
const {
  ModalBuilder,
  ActionRowBuilder,
  TextInputBuilder,
  TextInputStyle,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const { hasGiveawayPermission } = require("../utils/validators");

/**
 * Команда /gstart - открывает модалку создания розыгрыша
 */
async function handleGstart(interaction) {
  if (!hasGiveawayPermission(interaction.memberPermissions)) {
    return interaction.reply({
      content: "У тебя нет прав для создания розыгрышей.",
      ephemeral: true,
    });
  }

  const modal = new ModalBuilder()
    .setCustomId("gw_create_modal")
    .setTitle("♡ ៸៸ . Розыгрыш");

  const prizeInput = new TextInputBuilder()
    .setCustomId("gw_prize")
    .setLabel("○ Приз (что разыгрываем?)")
    .setPlaceholder("Nitro, роль и т.п.")
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const durationInput = new TextInputBuilder()
    .setCustomId("gw_duration")
    .setLabel("○ Длительность (s/m/h/d)")
    .setPlaceholder("30m, 2h, 1d")
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const winnersInput = new TextInputBuilder()
    .setCustomId("gw_winners")
    .setLabel("○ Кол-во победителей")
    .setPlaceholder("1, 2, 3...")
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const channelInput = new TextInputBuilder()
    .setCustomId("gw_channel")
    .setLabel("○ Канал (ID опционально)")
    .setPlaceholder("Пусто = текущий канал")
    .setStyle(TextInputStyle.Short)
    .setRequired(false);

  const roleReqInput = new TextInputBuilder()
    .setCustomId("gw_role_req")
    .setLabel("○ Обязательная роль (ID опционально)")
    .setPlaceholder("ID роли, можно оставить пустым")
    .setStyle(TextInputStyle.Short)
    .setRequired(false);

  const row1 = new ActionRowBuilder().addComponents(prizeInput);
  const row2 = new ActionRowBuilder().addComponents(durationInput);
  const row3 = new ActionRowBuilder().addComponents(winnersInput);
  const row4 = new ActionRowBuilder().addComponents(channelInput);
  const row5 = new ActionRowBuilder().addComponents(roleReqInput);

  modal.addComponents(row1, row2, row3, row4, row5);
  await interaction.showModal(modal);
}

module.exports = { handleGstart };
