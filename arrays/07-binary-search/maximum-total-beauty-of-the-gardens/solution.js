function maximumBeauty(flowers, newFlowers, target, full, partial) {
  const s = flowers.map((f) => Math.min(f, target)).sort((a, b) => a - b);
  const n = s.length;
  const prefix = [0];
  for (const f of s) prefix.push(prefix[prefix.length - 1] + f);
  const level = s.map((f, i) => f * (i + 1) - prefix[i + 1]); // cost to level the first i + 1
  const done = s.filter((f) => f === target).length;
  let rest = newFlowers;
  let best = 0;
  for (let complete = done; complete <= n; complete++) {
    if (complete > done) {
      rest -= target - s[n - complete];
      if (rest < 0) break;
    }
    let value = complete * full;
    if (complete < n) {
      let low = 1;
      let high = n - complete;
      while (low < high) {
        const mid = (low + high + 1) >> 1;
        if (level[mid - 1] <= rest) low = mid;
        else high = mid - 1;
      }
      value += Math.min(target - 1, Math.floor((rest + prefix[low]) / low)) * partial;
    }
    best = Math.max(best, value);
  }
  return best;
}

module.exports = { maximumBeauty };
