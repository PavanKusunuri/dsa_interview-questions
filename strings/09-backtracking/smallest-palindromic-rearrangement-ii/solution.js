function kthPalindromeRearrangement(s, k) {
  const n = s.length;
  const half = n >> 1;
  const count = new Map();
  for (const c of s.slice(0, half)) count.set(c, (count.get(c) ?? 0) + 1);
  const letters = [...count.keys()].sort();
  const left = letters.map((c) => count.get(c));
  const limit = BigInt(k);
  const arrangements = () => {
    let result = 1n;
    let placed = 0;
    for (const amount of left) {
      placed += amount;
      const r = Math.min(amount, placed - amount);
      let ways = 1n;
      for (let i = 0; i < r; i++) {
        ways = (ways * BigInt(placed - i)) / BigInt(i + 1);
        if (ways > limit) return ways;
      }
      result *= ways;
      if (result > limit) return result;
    }
    return result;
  };
  let rank = limit;
  if (arrangements() < rank) return '';
  let built = '';
  for (let step = 0; step < half; step++) {
    for (let i = 0; i < letters.length; i++) {
      if (!left[i]) continue;
      left[i]--;
      const ways = arrangements();
      if (ways >= rank) {
        built += letters[i];
        break;
      }
      rank -= ways;
      left[i]++;
    }
  }
  const middle = n % 2 ? s[half] : '';
  return built + middle + [...built].reverse().join('');
}

module.exports = { kthPalindromeRearrangement };
