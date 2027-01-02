function escapeGhosts(ghosts, target) {
  const [x, y] = target;
  const mine = Math.abs(x) + Math.abs(y);
  return ghosts.every(([a, b]) => Math.abs(a - x) + Math.abs(b - y) > mine);
}

module.exports = { escapeGhosts };
