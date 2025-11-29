// src/utils/giveawayStorage.js
const fs = require("fs");
const path = require("path");
const config = require("../config");

const GIVEAWAYS_FILE = config.GIVEAWAYS_FILE;

function loadGiveaways() {
  if (!fs.existsSync(GIVEAWAYS_FILE)) {
    fs.writeFileSync(GIVEAWAYS_FILE, JSON.stringify([]));
  }
  try {
    return JSON.parse(fs.readFileSync(GIVEAWAYS_FILE, "utf8"));
  } catch {
    return [];
  }
}

function saveGiveaways(data) {
  fs.writeFileSync(GIVEAWAYS_FILE, JSON.stringify(data, null, 2));
}

function getGiveawayById(messageId) {
  const giveaways = loadGiveaways();
  return giveaways.find((g) => g.messageId === messageId);
}

function updateGiveaway(messageId, updates) {
  const giveaways = loadGiveaways();
  const gw = giveaways.find((g) => g.messageId === messageId);
  if (gw) {
    Object.assign(gw, updates);
    saveGiveaways(giveaways);
    return gw;
  }
  return null;
}

function deleteGiveaway(messageId) {
  const giveaways = loadGiveaways();
  const filtered = giveaways.filter((g) => g.messageId !== messageId);
  saveGiveaways(filtered);
}

module.exports = {
  loadGiveaways,
  saveGiveaways,
  getGiveawayById,
  updateGiveaway,
  deleteGiveaway,
};
