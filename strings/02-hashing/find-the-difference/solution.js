function findTheDifference(s, t) {
  let code = 0;
  for (const c of s + t) code ^= c.charCodeAt(0);
  return String.fromCharCode(code);
}

module.exports = { findTheDifference };
