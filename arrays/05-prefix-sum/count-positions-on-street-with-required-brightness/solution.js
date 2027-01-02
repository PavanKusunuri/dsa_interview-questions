function meetRequirement(n, lights, requirement) {
  const change = new Array(n + 1).fill(0);
  for (const [position, reach] of lights) {
    change[Math.max(position - reach, 0)]++;
    change[Math.min(position + reach, n - 1) + 1]--;
  }
  let have = 0;
  return requirement.filter((need, i) => (have += change[i]) >= need).length;
}

module.exports = { meetRequirement };
