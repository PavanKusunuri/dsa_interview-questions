function isMatch(s, p) {
  const memo = new Map();
  const match = (i, j) => {
    const key = i * (p.length + 1) + j;
    if (memo.has(key)) return memo.get(key);
    let result;
    if (j === p.length) result = i === s.length;
    else {
      const first = i < s.length && (p[j] === s[i] || p[j] === '.');
      if (p[j + 1] === '*') result = match(i, j + 2) || (first && match(i + 1, j));
      else result = first && match(i + 1, j + 1);
    }
    memo.set(key, result);
    return result;
  };
  return match(0, 0);
}

module.exports = { isMatch };
