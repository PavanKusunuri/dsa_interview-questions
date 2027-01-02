function toggleLightBulbs(bulbs) {
  const on = new Set();
  for (const b of bulbs) if (!on.delete(b)) on.add(b);
  return [...on].sort((a, b) => a - b);
}

module.exports = { toggleLightBulbs };
