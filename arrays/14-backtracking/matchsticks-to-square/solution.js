function makesquare(matchsticks) {
  const total = matchsticks.reduce((a, b) => a + b, 0);
  const sticks = [...matchsticks].sort((a, b) => b - a);
  const side = total / 4;
  if (total % 4 || sticks[0] > side) return false;
  const sides = [0, 0, 0, 0];
  const place = (i) => {
    if (i === sticks.length) return true;
    const tried = new Set();
    for (let k = 0; k < 4; k++) {
      if (sides[k] + sticks[i] > side || tried.has(sides[k])) continue;
      tried.add(sides[k]);
      sides[k] += sticks[i];
      if (place(i + 1)) return true;
      sides[k] -= sticks[i];
    }
    return false;
  };
  return place(0);
}

module.exports = { makesquare };
