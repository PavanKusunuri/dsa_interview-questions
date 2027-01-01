function alphabetBoardPath(target) {
  let row = 0;
  let col = 0;
  let result = '';
  const times = (ch, n) => ch.repeat(Math.max(0, n));
  for (const c of target) {
    const code = c.charCodeAt(0) - 97;
    const r = Math.floor(code / 5);
    const k = code % 5;
    result += times('U', row - r) + times('L', col - k) + times('D', r - row) + times('R', k - col) + '!';
    row = r;
    col = k;
  }
  return result;
}

module.exports = { alphabetBoardPath };
