function minSteps(s, t) {
  const count = {};
  for (const c of t) count[c] = (count[c] ?? 0) + 1;
  let steps = 0;
  for (const c of s) {
    if (count[c]) count[c]--;
    else steps++;
  }
  return steps;
}

module.exports = { minSteps };
