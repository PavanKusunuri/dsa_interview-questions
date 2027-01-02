function minTotalTime(forward, backward, queries) {
  const prefix = (list) => list.reduce((sums, x) => (sums.push(sums[sums.length - 1] + x), sums), [0]);
  const ahead = prefix(forward);
  const behind = prefix(backward);
  const wrap = (value, around) => ((value % around) + around) % around;
  let total = 0;
  let at = 0;
  for (const house of queries) {
    const one = wrap(ahead[house] - ahead[at], ahead[ahead.length - 1]);
    const other = wrap(behind[at + 1] - behind[house + 1], behind[behind.length - 1]);
    total += Math.min(one, other);
    at = house;
  }
  return total;
}

module.exports = { minTotalTime };
