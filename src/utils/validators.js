// src/utils/validators.js

function hasGiveawayPermission(memberPermissions) {
  return memberPermissions.has("ManageGuild");
}

function validateGiveawayParams(duration, winnersCount) {
  if (!duration || isNaN(winnersCount) || winnersCount <= 0) {
    return {
      valid: false,
      error:
        "Неверный формат длительности или количества победителей.\nПример: `10m`, `1h` и `1-5` победителей.",
    };
  }
  return { valid: true };
}


function extractId(input) {
  if (!input || !input.trim()) return null;
  const match = input.match(/\d{17,20}/);
  return match ? match[0] : null;
}

module.exports = {
  hasGiveawayPermission,
  validateGiveawayParams,
  extractId,
};
