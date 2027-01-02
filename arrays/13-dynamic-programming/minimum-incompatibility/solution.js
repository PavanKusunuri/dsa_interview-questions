function minimumIncompatibility(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const n = s.length;
  const size = n / k;
  const memo = new Map();
  const best = (mask) => {
    if (mask === (1 << n) - 1) return 0;
    if (memo.has(mask)) return memo.get(mask);
    let first = 0;
    while ((mask >> first) & 1) first++;
    let result = Infinity;
    const pick = (last, used, count) => {
      if (count === size) {
        result = Math.min(result, s[last] - s[first] + best(used));
        return;
      }
      for (let i = last + 1; i < n; i++) {
        if (!((used >> i) & 1) && s[i] !== s[last]) pick(i, used | (1 << i), count + 1);
      }
    };
    pick(first, mask | (1 << first), 1);
    memo.set(mask, result);
    return result;
  };
  const answer = best(0);
  return answer === Infinity ? -1 : answer;
}

module.exports = { minimumIncompatibility };
