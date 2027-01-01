function sumAndMultiplyQueries(s, queries) {
  const mod = 1000000007;
  const times = (a, b) => (((a * (b >>> 15)) % mod) * 32768 + a * (b & 32767)) % mod;
  const value = [0];
  const total = [0];
  const count = [0];
  const power = [1];
  for (let i = 0; i < s.length; i++) {
    const d = Number(s[i]);
    value.push(d ? (value[i] * 10 + d) % mod : value[i]);
    total.push(total[i] + d);
    count.push(count[i] + (d ? 1 : 0));
    power.push((power[i] * 10) % mod);
  }
  return queries.map(([l, r]) => {
    const x = (value[r + 1] - times(value[l], power[count[r + 1] - count[l]]) + mod) % mod;
    return times(x, total[r + 1] - total[l]);
  });
}

module.exports = { sumAndMultiplyQueries };
