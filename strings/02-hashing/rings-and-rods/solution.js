function countPoints(rings) {
  const rods = Array.from({ length: 10 }, () => new Set());
  for (let i = 0; i < rings.length; i += 2) rods[Number(rings[i + 1])].add(rings[i]);
  return rods.filter((colours) => colours.size === 3).length;
}

module.exports = { countPoints };
