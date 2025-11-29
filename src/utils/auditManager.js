/**
 * Утилита для создания приватной категории и audit-каналов
 */
async function getOrCreateAuditChannel(client, guildId) {
  try {
    const guild = await client.guilds.fetch(guildId).catch(() => null);
    if (!guild) return null;

    // Найдём существующую категорию
    const existingCat = guild.channels.cache.find(c => c.type === 4 && c.name && c.name.toLowerCase().includes('log'));
    let category = existingCat;

    if (!category) {
      category = await guild.channels.create({ name: 'giveaway-logs', type: 4, permissionOverwrites: [
        { id: guild.roles.everyone.id, deny: ['ViewChannel'] },
      ] }).catch(() => null);
    }

    if (!category) return null;

    // Создадим audit-канал
    let audit = guild.channels.cache.find(c => c.parentId === category.id && c.name === 'audit-log');
    if (!audit) {
      audit = await guild.channels.create({ name: 'audit-log', type: 0, parent: category.id, permissionOverwrites: [
        { id: guild.roles.everyone.id, deny: ['ViewChannel'] },
        { id: client.user.id, allow: ['ViewChannel', 'SendMessages'] },
      ] }).catch(() => null);
    }

    return audit || null;
  } catch (err) {
    return null;
  }
}

module.exports = { getOrCreateAuditChannel };
