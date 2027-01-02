function convertNumber(s) {
  const words = 'zero one two three four five six seven eight nine'.split(' ');
  let out = '';
  for (let i = 0; i < s.length; ) {
    const digit = words.findIndex((word) => s.startsWith(word, i));
    if (digit < 0) i++;
    else {
      out += digit;
      i += words[digit].length;
    }
  }
  return out;
}

module.exports = { convertNumber };
