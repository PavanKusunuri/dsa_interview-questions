function countExactlyK(s, k) {
  const atMost = (limit) => {
    const count = new Map();
    let left = 0;
    let total = 0;
    for (let right = 0; right < s.length; right++) {
      count.set(s[right], (count.get(s[right]) ?? 0) + 1);
      while (count.size > limit) {
        const out = s[left++];
        count.set(out, count.get(out) - 1);
        if (!count.get(out)) count.delete(out);
      }
      total += right - left + 1;
    }
    return total;
  };
  return k > 0 ? atMost(k) - atMost(k - 1) : 0;
}

module.exports = { countExactlyK };
