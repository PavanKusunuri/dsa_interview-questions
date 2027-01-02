function minTravelTime(l, n, k, position, time) {
  const prefix = [0];
  for (const t of time) prefix.push(prefix[prefix.length - 1] + t);
  const memo = new Map();
  const best = (previous, i, left) => {
    if (i === n - 1) return left === 0 ? 0 : Infinity;
    const key = ((previous + 1) * n + i) * (k + 1) + left;
    if (memo.has(key)) return memo.get(key);
    const rate = prefix[i + 1] - prefix[previous + 1];
    let result = Infinity;
    for (let j = i + 1; j < Math.min(n, i + left + 2); j++) {
      result = Math.min(result, (position[j] - position[i]) * rate + best(i, j, left - (j - i - 1)));
    }
    memo.set(key, result);
    return result;
  };
  return best(-1, 0, k);
}

module.exports = { minTravelTime };
