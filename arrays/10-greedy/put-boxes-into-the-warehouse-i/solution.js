function maxBoxesInWarehouse(boxes, warehouse) {
  const heights = [];
  for (const h of warehouse) heights.push(Math.min(h, heights.length ? heights[heights.length - 1] : h));
  const sorted = [...boxes].sort((a, b) => a - b);
  let placed = 0;
  for (let i = heights.length - 1; i >= 0; i--) {
    if (placed < sorted.length && sorted[placed] <= heights[i]) placed++;
  }
  return placed;
}

module.exports = { maxBoxesInWarehouse };
