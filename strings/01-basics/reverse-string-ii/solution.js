function reverseStr(s, k) {
  let result = '';
  for (let i = 0; i < s.length; i += 2 * k) {
    result += [...s.slice(i, i + k)].reverse().join('') + s.slice(i + k, i + 2 * k);
  }
  return result;
}

module.exports = { reverseStr };
