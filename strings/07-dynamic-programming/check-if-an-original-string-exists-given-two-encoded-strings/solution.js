function possiblyEquals(s1, s2) {
  const n = s1.length;
  const m = s2.length;
  const memo = new Map();
  const isDigit = (c) => c >= '0' && c <= '9';
  const skip = (s, start, next) => {
    let value = 0;
    for (let k = start; k < s.length && isDigit(s[k]); k++) {
      value = value * 10 + Number(s[k]);
      if (next(k + 1, value)) return true;
    }
    return false;
  };
  const solve = (i, j, diff) => {
    if (i === n && j === m) return diff === 0;
    const key = `${i},${j},${diff}`;
    if (memo.has(key)) return memo.get(key);
    let result = false;
    if (i < n && isDigit(s1[i])) result = skip(s1, i, (k, v) => solve(k, j, diff + v));
    else if (j < m && isDigit(s2[j])) result = skip(s2, j, (k, v) => solve(i, k, diff - v));
    else if (diff > 0) result = j < m && solve(i, j + 1, diff - 1);
    else if (diff < 0) result = i < n && solve(i + 1, j, diff + 1);
    else result = i < n && j < m && s1[i] === s2[j] && solve(i + 1, j + 1, 0);
    memo.set(key, result);
    return result;
  };
  return solve(0, 0, 0);
}

module.exports = { possiblyEquals };
