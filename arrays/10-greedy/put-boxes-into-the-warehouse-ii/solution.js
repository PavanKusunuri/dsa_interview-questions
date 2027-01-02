function maxBoxesInWarehouse(boxes, warehouse) {
  const right = [...warehouse];
  for (let i = right.length - 2; i >= 0; i--) right[i] = Math.min(right[i], right[i + 1]);
  let low = Infinity;
  const heights = warehouse.map((h, i) => Math.max((low = Math.min(low, h)), right[i])).sort((a, b) => a - b);
  const sorted = [...boxes].sort((a, b) => a - b);
  let placed = 0;
  for (const height of heights) if (placed < sorted.length && sorted[placed] <= height) placed++;
  return placed;
}

module.exports = { maxBoxesInWarehouse };
