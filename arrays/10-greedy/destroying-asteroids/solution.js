function asteroidsDestroyed(mass, asteroids) {
  for (const a of [...asteroids].sort((x, y) => x - y)) {
    if (a > mass) return false;
    mass += a;
  }
  return true;
}

module.exports = { asteroidsDestroyed };
