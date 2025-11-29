
const { Client, GatewayIntentBits, Partials } = require("discord.js");
const config = require("./src/config");
const logger = require("./src/utils/logger");
const { setupReady } = require("./src/events/ready");
const { setupInteractionCreate } = require("./src/events/interactionCreate");

// Очистить консоль и показать заголовок
logger.clear();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Channel],
});

logger.start("Инициализация клиента Discord.js");
setupReady(client);
setupInteractionCreate(client);

client.login(config.TOKEN);

logger.info("Подключение к Discord...");
