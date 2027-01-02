function bestTower(towers, center, radius) {
  const [cx, cy] = center;
  let best = null;
  for (const [x, y, q] of towers) {
    if (Math.abs(x - cx) + Math.abs(y - cy) > radius) continue;
    if (!best || q > best[2] || (q === best[2] && (x < best[0] || (x === best[0] && y < best[1])))) best = [x, y, q];
  }
  return best ? [best[0], best[1]] : [-1, -1];
}

module.exports = { bestTower };
