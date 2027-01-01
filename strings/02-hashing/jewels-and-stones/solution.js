function numJewelsInStones(jewels, stones) {
  const set = new Set(jewels);
  return [...stones].filter((s) => set.has(s)).length;
}

module.exports = { numJewelsInStones };
