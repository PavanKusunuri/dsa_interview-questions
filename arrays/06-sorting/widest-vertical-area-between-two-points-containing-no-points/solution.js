function maxWidthOfVerticalArea(points) {
  const xs = points.map(([x]) => x).sort((a, b) => a - b);
  let best = 0;
  for (let i = 1; i < xs.length; i++) best = Math.max(best, xs[i] - xs[i - 1]);
  return best;
}

module.exports = { maxWidthOfVerticalArea };
