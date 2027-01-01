function addBoldTag(s, words) {
  const bold = new Array(s.length).fill(false);
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    for (const word of words) {
      if (s.startsWith(word, i)) end = Math.max(end, i + word.length);
    }
    bold[i] = i < end;
  }
  let result = '';
  for (let i = 0; i < s.length; i++) {
    if (bold[i] && !bold[i - 1]) result += '<b>';
    result += s[i];
    if (bold[i] && !bold[i + 1]) result += '</b>';
  }
  return result;
}

module.exports = { addBoldTag };
