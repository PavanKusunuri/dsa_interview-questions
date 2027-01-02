function maxWeight(pizzas) {
  const s = [...pizzas].sort((a, b) => b - a);
  const days = s.length / 4;
  const odd = Math.ceil(days / 2);
  let total = 0;
  for (let i = 0; i < odd; i++) total += s[i];
  for (let d = 0; d < days - odd; d++) total += s[odd + 1 + 2 * d];
  return total;
}

module.exports = { maxWeight };
