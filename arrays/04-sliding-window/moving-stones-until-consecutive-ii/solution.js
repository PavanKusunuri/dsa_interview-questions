function numMovesStonesII(stones) {
  const s = [...stones].sort((a, b) => a - b);
  const n = s.length;
  const most = Math.max(s[n - 1] - s[1], s[n - 2] - s[0]) - n + 2;
  let least = n;
  for (let i = 0, j = 0; j < n; j++) {
    while (s[j] - s[i] + 1 > n) i++;
    const inside = j - i + 1;
    // the one stone outside cannot jump straight in
    const cost = inside === n - 1 && s[j] - s[i] + 1 === n - 1 ? 2 : n - inside;
    least = Math.min(least, cost);
  }
  return [least, most];
}

module.exports = { numMovesStonesII };
