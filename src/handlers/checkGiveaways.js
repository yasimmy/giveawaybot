// src/handlers/checkGiveaways.js
const { loadGiveaways } = require("../utils/giveawayStorage");
const { finishGiveaway } = require("./giveawayFinish");

/**
 * Периодически проверяет и завершает истёкшие розыгрыши
 */
async function checkGiveaways(client) {
  const giveaways = loadGiveaways();
  const now = Date.now();

  for (const gw of giveaways) {
    if (!gw.ended && gw.endTimestamp <= now) {
      await finishGiveaway(gw, client);
    }
  }
}

module.exports = { checkGiveaways };
