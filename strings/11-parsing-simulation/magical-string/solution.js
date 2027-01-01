function magicalString(n) {
  const s = [1, 2, 2];
  for (let read = 2; s.length < n; read++) {
    const next = 3 - s[s.length - 1];
    for (let i = 0; i < s[read]; i++) s.push(next);
  }
  return s.slice(0, n).filter((x) => x === 1).length;
}

module.exports = { magicalString };
