function equalFrequency(word) {
  const count = new Map();
  for (const c of word) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count.keys()].some((c) => {
    const rest = new Map(count);
    rest.set(c, rest.get(c) - 1);
    return new Set([...rest.values()].filter(Boolean)).size === 1;
  });
}

module.exports = { equalFrequency };
