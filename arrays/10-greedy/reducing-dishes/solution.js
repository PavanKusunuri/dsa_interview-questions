function maxSatisfaction(satisfaction) {
  let running = 0;
  let total = 0;
  for (const x of [...satisfaction].sort((a, b) => b - a)) {
    if (running + x <= 0) break;
    running += x;
    total += running;
  }
  return total;
}

module.exports = { maxSatisfaction };
