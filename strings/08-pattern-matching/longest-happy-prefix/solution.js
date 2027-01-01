function longestPrefix(s) {
  const fail = new Array(s.length).fill(0);
  for (let i = 1; i < s.length; i++) {
    let k = fail[i - 1];
    while (k && s[i] !== s[k]) k = fail[k - 1];
    fail[i] = k + (s[i] === s[k] ? 1 : 0);
  }
  return s.length ? s.slice(0, fail[s.length - 1]) : '';
}

module.exports = { longestPrefix };
