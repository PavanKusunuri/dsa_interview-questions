function matchReplacement(s, sub, mappings) {
  const allowed = new Set(mappings.map(([old, next]) => old + next));
  for (let i = 0; i + sub.length <= s.length; i++) {
    let k = 0;
    while (k < sub.length && (s[i + k] === sub[k] || allowed.has(sub[k] + s[i + k]))) k++;
    if (k === sub.length) return true;
  }
  return false;
}

module.exports = { matchReplacement };
