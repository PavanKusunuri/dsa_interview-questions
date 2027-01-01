function smallestString(s) {
  const chars = [...s];
  let i = 0;
  while (i < chars.length && chars[i] === 'a') i++;
  if (i === chars.length) return s.slice(0, -1) + 'z';
  for (; i < chars.length && chars[i] !== 'a'; i++) {
    chars[i] = String.fromCharCode(chars[i].charCodeAt(0) - 1);
  }
  return chars.join('');
}

module.exports = { smallestString };
