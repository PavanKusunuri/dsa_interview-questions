function numRabbits(answers) {
  const count = new Map();
  for (const k of answers) count.set(k, (count.get(k) ?? 0) + 1);
  let total = 0;
  for (const [k, c] of count) total += Math.ceil(c / (k + 1)) * (k + 1);
  return total;
}

module.exports = { numRabbits };
