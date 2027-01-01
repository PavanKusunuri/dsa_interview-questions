function modifyString(s) {
  const chars = [...s];
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '?') chars[i] = [...'abc'].find((x) => x !== chars[i - 1] && x !== chars[i + 1]);
  }
  return chars.join('');
}

module.exports = { modifyString };
