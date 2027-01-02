function minTransfers(transactions) {
  const balance = new Map();
  for (const [a, b, amount] of transactions) {
    balance.set(a, (balance.get(a) ?? 0) - amount);
    balance.set(b, (balance.get(b) ?? 0) + amount);
  }
  const debts = [...balance.values()].filter((v) => v);
  const size = 1 << debts.length;
  const total = new Array(size).fill(0);
  const groups = new Array(size).fill(0);
  for (let mask = 1; mask < size; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    total[mask] = total[mask & (mask - 1)] + debts[low];
    let best = 0;
    for (let i = 0; i < debts.length; i++) {
      if ((mask >> i) & 1) best = Math.max(best, groups[mask & ~(1 << i)]);
    }
    groups[mask] = best + (total[mask] === 0 ? 1 : 0);
  }
  return debts.length - groups[size - 1];
}

module.exports = { minTransfers };
