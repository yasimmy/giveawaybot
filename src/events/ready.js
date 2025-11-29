// src/events/ready.js
const { registerCommands } = require("../commands/registerCommands");
const { checkGiveaways } = require("../handlers/checkGiveaways");
const config = require("../config");
const logger = require("../utils/logger");
const auditManager = require("../utils/auditManager");


// * Событие ready - бот готов к работе

async function setupReady(client) {
  client.once("ready", async () => {
    logger.success(`Подключено как ${client.user.tag}`);

    try {
      await registerCommands(client);
    } catch (err) {
      logger.error(`Ошибка регистрации команд: ${err.message}`);
    }

    // Убедимся, что есть приватный audit-канал
    try {
      await auditManager.getOrCreateAuditChannel(client, config.GUILD_ID);
      logger.info("Audit-канал проверен/создан");
    } catch (err) {
      logger.warn(`Не удалось создать audit-канал: ${err.message}`);
    }

    // Периодическая проверка розыгрышей
    setInterval(() => checkGiveaways(client), config.CHECK_INTERVAL);
    logger.info(`Проверка розыгрышей включена (интервал: ${config.CHECK_INTERVAL / 1000}с)`);

    // Установка статуса бота
    try {
      const { ActivityType } = require("discord.js");
      await client.user.setPresence({
        activities: [
          {
            name: "Розыгрыши уже здесь!",
            type: ActivityType.Streaming,
            url: "https://twitch.tv/oyasimmy"
          }
        ],
        status: "online"
      });
      logger.success("Статус бота установлен");
    } catch (err) {
      logger.warn(`Ошибка при установке статуса: ${err.message}`);
    }
  });
}

module.exports = { setupReady };
