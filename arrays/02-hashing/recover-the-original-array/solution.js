function recoverArray(nums) {
  const s = [...nums].sort((a, b) => a - b);
  for (let j = 1; j < s.length; j++) {
    const gap = s[j] - s[0];
    if (gap === 0 || gap % 2) continue;
    const left = new Map();
    for (const x of s) left.set(x, (left.get(x) ?? 0) + 1);
    const original = [];
    let paired = true;
    for (const x of s) {
      if (!left.get(x)) continue;
      if (!left.get(x + gap)) {
        paired = false;
        break;
      }
      left.set(x, left.get(x) - 1);
      left.set(x + gap, left.get(x + gap) - 1);
      original.push(x + gap / 2);
    }
    if (paired) return original;
  }
  return [];
}

module.exports = { recoverArray };
