function areAlmostEqual(s1, s2) {
  const diff = [...s1].map((c, i) => [c, s2[i]]).filter(([a, b]) => a !== b);
  if (diff.length === 0) return true;
  return diff.length === 2 && diff[0][0] === diff[1][1] && diff[0][1] === diff[1][0];
}

module.exports = { areAlmostEqual };
