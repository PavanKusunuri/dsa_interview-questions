function majorityFrequencyGroup(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const groups = new Map();
  for (const [c, v] of count) {
    if (!groups.has(v)) groups.set(v, []);
    groups.get(v).push(c);
  }
  const best = [...groups].sort((a, b) => b[1].length - a[1].length || b[0] - a[0])[0][1];
  return best.sort().join('');
}

module.exports = { majorityFrequencyGroup };
