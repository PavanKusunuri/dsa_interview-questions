function maxTotal(value, limit) {
  const groups = new Map();
  value.forEach((v, i) => {
    if (!groups.has(limit[i])) groups.set(limit[i], []);
    groups.get(limit[i]).push(v);
  });
  let total = 0;
  for (const [cap, values] of groups) {
    for (const v of values.sort((a, b) => b - a).slice(0, cap)) total += v;
  }
  return total;
}

module.exports = { maxTotal };
