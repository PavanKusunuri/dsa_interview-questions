function isSubsequence(s, t) {
  let i = 0;
  for (const c of t) {
    if (c === s[i]) i++;
  }
  return i === s.length;
}

module.exports = { isSubsequence };
