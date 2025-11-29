// src/commands/registerCommands.js
const { REST, Routes, SlashCommandBuilder } = require("discord.js");
const config = require("../config");
const logger = require("../utils/logger");

/**
 * Регистрирует слэш-команды на сервере
 */
async function registerCommands(client) {
  const commands = [
    new SlashCommandBuilder()
      .setName("gstart")
      .setDescription("Создать розыгрыш"),

    new SlashCommandBuilder()
      .setName("gend")
      .setDescription("Принудительно завершить розыгрыш")
      .addStringOption((opt) =>
        opt
          .setName("message_id")
          .setDescription("ID сообщения с розыгрышем")
          .setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("greroll")
      .setDescription("Реролл розыгрыша (выбрать новых победителей)")
      .addStringOption((opt) =>
        opt
          .setName("message_id")
          .setDescription("ID сообщения с розыгрышем")
          .setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("glist")
      .setDescription("Список розыгрышей")
      .addStringOption((opt) =>
        opt
          .setName("status")
          .setDescription("Фильтр по статусу")
          .addChoices(
            { name: "Активные", value: "active" },
            { name: "Завершённые", value: "ended" },
            { name: "Все", value: "all" }
          )
          .setRequired(false)
      ),

    new SlashCommandBuilder()
      .setName("ghelp")
      .setDescription("Справка по командам бота"),

    new SlashCommandBuilder()
      .setName("gautors")
      .setDescription("Авторы проекта и контакты"),

    new SlashCommandBuilder()
      .setName("gcancel")
      .setDescription("Отменить розыгрыш")
      .addStringOption((opt) =>
        opt.setName("message_id").setDescription("ID сообщения с розыгрышем").setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("gparticipants")
      .setDescription("Показать участников розыгрыша")
      .addStringOption((opt) =>
        opt.setName("message_id").setDescription("ID сообщения с розыгрышем").setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("gextend")
      .setDescription("Продлить розыгрыш")
      .addStringOption((opt) =>
        opt.setName("message_id").setDescription("ID сообщения с розыгрышем").setRequired(true)
      )
      .addStringOption((opt) =>
        opt.setName("duration").setDescription("Добавить время, напр. 10m, 1h").setRequired(true)
      ),

    new SlashCommandBuilder()
      .setName("gedit")
      .setDescription("Редактировать активный розыгрыш")
      .addStringOption((opt) =>
        opt.setName("message_id").setDescription("ID сообщения с розыгрышем").setRequired(true)
      )
      .addStringOption((opt) => opt.setName("prize").setDescription("Новый приз").setRequired(false))
      .addIntegerOption((opt) => opt.setName("winners").setDescription("Кол-во победителей").setRequired(false))
      .addRoleOption((opt) => opt.setName("role").setDescription("Требуемая роль").setRequired(false)),
  ].map((cmd) => cmd.toJSON());

  const rest = new REST({ version: "10" }).setToken(config.TOKEN);
  await rest.put(Routes.applicationGuildCommands(config.CLIENT_ID, config.GUILD_ID), {
    body: commands,
  });

  logger.success("Слэш-команды зарегистрированы (4 команды: /gstart, /gend, /greroll, /glist)");
}

module.exports = { registerCommands };