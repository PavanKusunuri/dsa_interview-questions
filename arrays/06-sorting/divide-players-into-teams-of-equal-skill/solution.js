function dividePlayers(skill) {
  const s = [...skill].sort((a, b) => a - b);
  const target = s[0] + s[s.length - 1];
  let total = 0;
  for (let i = 0; i < s.length / 2; i++) {
    const other = s[s.length - 1 - i];
    if (s[i] + other !== target) return -1;
    total += s[i] * other;
  }
  return total;
}

module.exports = { dividePlayers };
