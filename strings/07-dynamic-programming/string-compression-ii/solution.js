function getLengthOfOptimalCompression(s, k) {
  const memo = new Map();
  const best = (i, left) => {
    if (s.length - i <= left) return 0;
    const key = i * 128 + left;
    if (memo.has(key)) return memo.get(key);
    let result = left ? best(i + 1, left - 1) : Infinity;
    let same = 0;
    let other = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === s[i]) same++;
      else other++;
      if (other > left) break;
      const length = 1 + (same > 1 ? String(same).length : 0);
      result = Math.min(result, length + best(j + 1, left - other));
    }
    memo.set(key, result);
    return result;
  };
  return best(0, k);
}

module.exports = { getLengthOfOptimalCompression };
