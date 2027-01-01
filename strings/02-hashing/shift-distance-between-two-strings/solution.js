function shiftDistance(s, t, nextCost, previousCost) {
  const cost = (a, b, table, step) => {
    let total = 0;
    for (; a !== b; a = (a + step + 26) % 26) total += table[a];
    return total;
  };
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const a = s.charCodeAt(i) - 97;
    const b = t.charCodeAt(i) - 97;
    total += Math.min(cost(a, b, nextCost, 1), cost(a, b, previousCost, -1));
  }
  return total;
}

module.exports = { shiftDistance };
