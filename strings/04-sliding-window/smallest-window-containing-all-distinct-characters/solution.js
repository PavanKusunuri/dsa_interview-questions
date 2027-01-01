function smallestDistinctWindow(s) {
  const need = new Set(s).size;
  const count = new Map();
  let left = 0;
  let best = s.length;
  for (let right = 0; right < s.length; right++) {
    count.set(s[right], (count.get(s[right]) ?? 0) + 1);
    while (need && count.size === need) {
      best = Math.min(best, right - left + 1);
      const out = s[left++];
      count.set(out, count.get(out) - 1);
      if (!count.get(out)) count.delete(out);
    }
  }
  return best;
}

module.exports = { smallestDistinctWindow };
