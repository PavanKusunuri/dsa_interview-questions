function countSteppingNumbers(low, high) {
  const mod = 1000000007;
  const upto = (limit) => {
    const memo = new Map();
    const count = (i, previous, tight, started) => {
      if (i === limit.length) return started ? 1 : 0;
      const key = ((i * 10 + previous) * 2 + (tight ? 1 : 0)) * 2 + (started ? 1 : 0);
      if (memo.has(key)) return memo.get(key);
      const top = tight ? Number(limit[i]) : 9;
      let total = 0;
      for (let d = 0; d <= top; d++) {
        if (started && Math.abs(d - previous) !== 1) continue;
        total = (total + count(i + 1, d, tight && d === top, started || d > 0)) % mod;
      }
      memo.set(key, total);
      return total;
    };
    return count(0, 0, true, false);
  };
  const first = [...low].every((c, i) => i === 0 || Math.abs(Number(c) - Number(low[i - 1])) === 1);
  return (upto(high) - upto(low) + (first ? 1 : 0) + mod) % mod;
}

module.exports = { countSteppingNumbers };
