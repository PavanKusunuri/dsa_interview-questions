function boldWords(words, s) {
  const bold = new Array(s.length).fill(false);
  for (const word of words) {
    for (let start = s.indexOf(word); start >= 0; start = s.indexOf(word, start + 1)) {
      bold.fill(true, start, start + word.length);
    }
  }
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (bold[i] && !bold[i - 1]) out += '<b>';
    out += s[i];
    if (bold[i] && !bold[i + 1]) out += '</b>';
  }
  return out;
}

module.exports = { boldWords };
