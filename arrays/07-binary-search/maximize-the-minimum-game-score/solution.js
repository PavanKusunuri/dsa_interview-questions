function maxScore(points, m) {
  const n = points.length;
  const movesNeeded = (goal) => {
    let used = 0;
    let extra = 0;
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const need = Number((goal + BigInt(p - 1)) / BigInt(p)) - extra;
      if (i === n - 1 && need <= 0) break;
      const visits = Math.max(need, 1);
      used += 2 * visits - 1;
      extra = visits - 1;
      if (used > m) break;
    }
    return used;
  };
  let low = 0n;
  let high = BigInt(Math.floor((m + 1) / 2)) * BigInt(points[0]);
  while (low < high) {
    const mid = (low + high + 1n) / 2n;
    if (movesNeeded(mid) <= m) low = mid;
    else high = mid - 1n;
  }
  return Number(low);
}

module.exports = { maxScore };
