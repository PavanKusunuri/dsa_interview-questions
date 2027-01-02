function numberOfAlternatingGroups(colors, k) {
  const n = colors.length;
  let run = 0;
  let total = 0;
  for (let i = 0; i < n + k - 1; i++) {
    run = i && colors[i % n] !== colors[(i - 1) % n] ? run + 1 : 1;
    if (run >= k) total++;
  }
  return total;
}

module.exports = { numberOfAlternatingGroups };
