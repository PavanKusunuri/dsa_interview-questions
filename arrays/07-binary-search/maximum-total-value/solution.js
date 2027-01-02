function maxTotalValue(value, decay, m) {
  const picks = (least) =>
    value.reduce((total, v, i) => (v >= least ? total + Math.floor((v - least) / decay[i]) + 1 : total), 0);
  let low = 1;
  let high = value.reduce((a, b) => Math.max(a, b)) + 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (picks(mid) <= m) high = mid;
    else low = mid + 1;
  }
  let total = 0n;
  let taken = 0;
  value.forEach((v, i) => {
    if (v < low) return;
    const c = Math.floor((v - low) / decay[i]) + 1;
    taken += c;
    total += BigInt(c) * BigInt(v) - (BigInt(decay[i]) * BigInt(c) * BigInt(c - 1)) / 2n;
  });
  if (low > 1) total += BigInt(m - taken) * BigInt(low - 1);
  return Number(total % 1000000007n);
}

module.exports = { maxTotalValue };
