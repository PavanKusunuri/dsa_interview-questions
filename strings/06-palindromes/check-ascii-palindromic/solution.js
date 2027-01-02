function isPalindromic(s) {
  const bits = [...s].map((c) => c.charCodeAt(0).toString(2).padStart(8, '0')).join('');
  return bits === [...bits].reverse().join('');
}

module.exports = { isPalindromic };
