function maxCount(banned, n, maxSum) {
  const blocked = [...new Set(banned.filter((x) => x <= n))].sort((a, b) => a - b);
  blocked.push(n + 1);
  let total = 0;
  let previous = 0;
  let left = BigInt(maxSum);
  for (const bad of blocked) {
    const cost = (count) => (BigInt(count) * BigInt(2 * previous + count + 1)) / 2n;
    let low = 0;
    let high = bad - previous - 1;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      if (cost(mid) <= left) low = mid;
      else high = mid - 1;
    }
    total += low;
    left -= cost(low);
    previous = bad;
  }
  return total;
}

module.exports = { maxCount };
