function countKeyChanges(s) {
  const t = s.toLowerCase();
  let changes = 0;
  for (let i = 1; i < t.length; i++) if (t[i] !== t[i - 1]) changes++;
  return changes;
}

module.exports = { countKeyChanges };
