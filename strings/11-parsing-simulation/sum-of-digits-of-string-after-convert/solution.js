function getLucky(s, k) {
  let digits = [...s].map((c) => c.charCodeAt(0) - 96).join('');
  for (let i = 0; i < k; i++) digits = String([...digits].reduce((a, d) => a + Number(d), 0));
  return Number(digits);
}

module.exports = { getLucky };
