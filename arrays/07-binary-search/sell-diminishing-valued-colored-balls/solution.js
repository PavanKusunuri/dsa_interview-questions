function maxProfit(inventory, orders) {
  let low = 0;
  let high = inventory.reduce((a, b) => Math.max(a, b), 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let sold = 0;
    for (const x of inventory) if (x > mid) sold += x - mid;
    if (sold <= orders) high = mid;
    else low = mid + 1;
  }
  let total = 0n;
  for (const x of inventory) {
    if (x <= low) continue;
    total += (BigInt(x + low + 1) * BigInt(x - low)) / 2n;
    orders -= x - low;
  }
  return Number((total + BigInt(orders) * BigInt(low)) % 1000000007n);
}

module.exports = { maxProfit };
