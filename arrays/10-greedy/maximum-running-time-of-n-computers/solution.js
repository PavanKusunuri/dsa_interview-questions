function maxRunTime(n, batteries) {
  const s = [...batteries].sort((a, b) => a - b);
  let total = s.reduce((a, b) => a + b, 0);
  while (s[s.length - 1] > Math.floor(total / n)) {
    total -= s.pop();
    n--;
  }
  return Math.floor(total / n);
}

module.exports = { maxRunTime };
