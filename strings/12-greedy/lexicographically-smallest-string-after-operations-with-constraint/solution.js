function getSmallestString(s, k) {
  const chars = [...s];
  for (let i = 0; i < chars.length; i++) {
    const code = chars[i].charCodeAt(0) - 97;
    const cost = Math.min(code, 26 - code);
    if (cost <= k) {
      chars[i] = 'a';
      k -= cost;
    } else {
      chars[i] = String.fromCharCode(97 + code - k);
      k = 0;
    }
  }
  return chars.join('');
}

module.exports = { getSmallestString };
