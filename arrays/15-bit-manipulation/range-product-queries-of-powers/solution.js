function productQueries(n, queries) {
  const prefix = [0];
  for (let i = 0; i < 31; i++) if ((n >> i) & 1) prefix.push(prefix[prefix.length - 1] + i);
  const powers = [1];
  for (let i = 1; i <= 500; i++) powers.push((powers[i - 1] * 2) % 1000000007);
  return queries.map(([l, r]) => powers[prefix[r + 1] - prefix[l]]);
}

module.exports = { productQueries };
