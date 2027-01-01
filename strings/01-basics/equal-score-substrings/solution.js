function scoreBalance(s) {
  const value = (c) => c.charCodeAt(0) - 96;
  const total = [...s].reduce((a, c) => a + value(c), 0);
  let running = 0;
  for (const c of s) {
    running += value(c);
    if (running * 2 === total) return true;
  }
  return false;
}

module.exports = { scoreBalance };
