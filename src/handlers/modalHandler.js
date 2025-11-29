// src/handlers/modalHandler.js
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const { parseDuration } = require("../utils/duration");
const { validateGiveawayParams, extractId } = require("../utils/validators");
const { loadGiveaways, saveGiveaways } = require("../utils/giveawayStorage");
const { createActiveGiveawayEmbed } = require("../designs/giveawayEmbed");
const logger = require("../utils/logger");

/**
 * Обработка модалки создания розыгрыша
 */
async function handleCreateModal(interaction) {
  const prize = interaction.fields.getTextInputValue("gw_prize");
  const durationStr = interaction.fields.getTextInputValue("gw_duration");
  const winnersStr = interaction.fields.getTextInputValue("gw_winners");
  const channelInput = interaction.fields.getTextInputValue("gw_channel");
  const roleReqInput = interaction.fields.getTextInputValue("gw_role_req");

  const duration = parseDuration(durationStr);
  const winnersCount = parseInt(winnersStr, 10);

  const validation = validateGiveawayParams(duration, winnersCount);
  if (!validation.valid) {
    return interaction.reply({
      content: validation.error,
      ephemeral: true,
    });
  }

  // Выбираем канал
  let channel = interaction.channel;
  if (channelInput && channelInput.trim().length > 0) {
    const channelId = extractId(channelInput);
    if (channelId) {
      const found = await interaction.guild.channels.fetch(channelId).catch(() => null);
      if (found) channel = found;
    }
  }

  // Обязательная роль
  let requiredRoleId = null;
  if (roleReqInput && roleReqInput.trim().length > 0) {
    requiredRoleId = extractId(roleReqInput);
  }

  const endTimestamp = Date.now() + duration;

  // Создаём embed
  const giveawayData = {
    messageId: null,
    channelId: channel.id,
    guildId: interaction.guildId,
    prize,
    winnersCount,
    endTimestamp,
    hostId: interaction.user.id,
    participants: [],
    ended: false,
    requiredRoleId: requiredRoleId || null,
  };

  const embed = createActiveGiveawayEmbed(giveawayData, interaction);

  // Создаём кнопки
  const joinBtn = new ButtonBuilder()
    .setCustomId("gw_join_temp")
    .setLabel("• ✩ • Участвовать")
    .setStyle(ButtonStyle.Secondary);

  const infoBtn = new ButtonBuilder()
    .setCustomId("gw_info_temp")
    .setLabel("• ✩ • Инфо")
    .setStyle(ButtonStyle.Secondary);

  const row = new ActionRowBuilder().addComponents(joinBtn, infoBtn);

  // Отправляем сообщение
  const msg = await channel.send({
    embeds: [embed],
    components: [row],
  });

  // Обновляем кастомные ID кнопок
  const realJoinBtn = ButtonBuilder.from(joinBtn).setCustomId(`gw_join_${msg.id}`);
  const realInfoBtn = ButtonBuilder.from(infoBtn).setCustomId(`gw_info_${msg.id}`);
  const realRow = new ActionRowBuilder().addComponents(realJoinBtn, realInfoBtn);

  await msg.edit({ components: [realRow] });

  // Сохраняем розыгрыш
  giveawayData.messageId = msg.id;
  const giveaways = loadGiveaways();
  giveaways.push(giveawayData);
  saveGiveaways(giveaways);

  logger.giveawayCreated(prize, winnersCount);

  await interaction.reply({
    content: `✩ Премиальный розыгрыш создан в ${channel}.\n◆ Приз: **${prize}**`,
    ephemeral: true,
  });
}

module.exports = { handleCreateModal };
