const { handleGstart } = require("../commands/gstart");
const { handleGend } = require("../commands/gend");
const { handleGreroll } = require("../commands/greroll");
const { handleGlist } = require("../commands/glist");
const { handleGcancel } = require("../commands/gcancel");
const { handleGparticipants } = require("../commands/gparticipants");
const { handleGextend } = require("../commands/gextend");
const { handleGedit } = require("../commands/gedit");
const { handleGhelp } = require("../commands/ghelp");
const { handleGautors } = require("../commands/gautors");
const { handleCreateModal } = require("../handlers/modalHandler");
const { handleJoin, handleInfo } = require("../handlers/buttonHandler");
const logger = require("../utils/logger");

async function setupInteractionCreate(client) {
  client.on("interactionCreate", async (interaction) => {
    try {
      if (interaction.isChatInputCommand()) {
        logger.command(interaction.commandName, interaction.user.username);
        
        if (interaction.commandName === "gstart") return handleGstart(interaction);
        if (interaction.commandName === "gend") return handleGend(interaction);
        if (interaction.commandName === "greroll") return handleGreroll(interaction);
        if (interaction.commandName === "glist") return handleGlist(interaction);
        if (interaction.commandName === "gcancel") return handleGcancel(interaction);
        if (interaction.commandName === "gparticipants") return handleGparticipants(interaction);
        if (interaction.commandName === "gextend") return handleGextend(interaction);
        if (interaction.commandName === "gedit") return handleGedit(interaction);
        if (interaction.commandName === "ghelp") return handleGhelp(interaction);
        if (interaction.commandName === "gautors") return handleGautors(interaction);
      }

      if (interaction.isButton()) {
        const customId = interaction.customId;
        logger.button(customId, interaction.user.username);
        
        if (customId.startsWith("gw_join_")) return handleJoin(interaction);
        if (customId.startsWith("gw_info_")) return handleInfo(interaction);
      }

      if (interaction.isModalSubmit()) {
        logger.modal(interaction.customId, interaction.user.username);
        
        if (interaction.customId === "gw_create_modal") return handleCreateModal(interaction);
      }
    } catch (err) {
      logger.error(`Ошибка в interactionCreate: ${err.message}`);
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({
          content: "✕ Что-то пошло не так, попробуй ещё раз.",
          ephemeral: true,
        });
      }
    }
  });
}

module.exports = { setupInteractionCreate };
