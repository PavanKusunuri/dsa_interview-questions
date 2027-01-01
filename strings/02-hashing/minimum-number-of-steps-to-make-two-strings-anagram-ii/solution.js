function minSteps(s, t) {
  const count = new Array(26).fill(0);
  for (const c of s) count[c.charCodeAt(0) - 97]++;
  for (const c of t) count[c.charCodeAt(0) - 97]--;
  return count.reduce((a, v) => a + Math.abs(v), 0);
}

module.exports = { minSteps };
