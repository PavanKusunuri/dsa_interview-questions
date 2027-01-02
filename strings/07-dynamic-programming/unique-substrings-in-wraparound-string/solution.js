function findSubstringInWraproundString(s) {
  const longest = {};
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    run = i && (s.charCodeAt(i) - s.charCodeAt(i - 1) + 26) % 26 === 1 ? run + 1 : 1;
    longest[s[i]] = Math.max(longest[s[i]] ?? 0, run);
  }
  return Object.values(longest).reduce((a, b) => a + b, 0);
}

module.exports = { findSubstringInWraproundString };
