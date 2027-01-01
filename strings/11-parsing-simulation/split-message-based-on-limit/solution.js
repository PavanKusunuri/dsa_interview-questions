function splitMessage(message, limit) {
  const n = message.length;
  let digits = 0;
  for (let parts = 1; parts <= n; parts++) {
    const tag = String(parts).length;
    digits += tag;
    if (3 + 2 * tag >= limit) break;
    if (limit * parts - (digits + parts * (3 + tag)) < n) continue;
    const result = [];
    let at = 0;
    for (let i = 1; i <= parts; i++) {
      const suffix = `<${i}/${parts}>`;
      const take = limit - suffix.length;
      result.push(message.slice(at, at + take) + suffix);
      at += take;
    }
    return result;
  }
  return [];
}

module.exports = { splitMessage };
