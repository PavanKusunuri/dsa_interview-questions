function isSolvable(words, result) {
  if (words.some((w) => w.length > result.length)) return false;
  const leading = new Set([...words, result].filter((w) => w.length > 1).map((w) => w[0]));
  const reverse = (w) => [...w].reverse().join('');
  const rows = words.map(reverse);
  const out = reverse(result);
  const digit = new Map();
  const used = new Array(10).fill(false);
  const assign = (c, d, then) => {
    if (used[d] || (d === 0 && leading.has(c))) return false;
    digit.set(c, d);
    used[d] = true;
    const ok = then();
    digit.delete(c);
    used[d] = false;
    return ok;
  };
  const solve = (col, row, total) => {
    if (col === out.length) return total === 0;
    if (row < rows.length) {
      if (col >= rows[row].length) return solve(col, row + 1, total);
      const c = rows[row][col];
      if (digit.has(c)) return solve(col, row + 1, total + digit.get(c));
      for (let d = 0; d < 10; d++) {
        if (assign(c, d, () => solve(col, row + 1, total + d))) return true;
      }
      return false;
    }
    const c = out[col];
    const d = total % 10;
    const carry = Math.floor(total / 10);
    if (digit.has(c)) return digit.get(c) === d && solve(col + 1, 0, carry);
    return assign(c, d, () => solve(col + 1, 0, carry));
  };
  return solve(0, 0, 0);
}

module.exports = { isSolvable };
