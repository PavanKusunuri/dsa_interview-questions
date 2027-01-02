function mergeSimilarItems(items1, items2) {
  const total = new Map();
  for (const [value, weight] of [...items1, ...items2]) total.set(value, (total.get(value) ?? 0) + weight);
  return [...total].sort((a, b) => a[0] - b[0]);
}

module.exports = { mergeSimilarItems };
