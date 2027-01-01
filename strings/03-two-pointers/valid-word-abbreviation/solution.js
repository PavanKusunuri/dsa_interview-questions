function validWordAbbreviation(word, abbr) {
  let i = 0;
  let skip = 0;
  for (const c of abbr) {
    if (c >= '0' && c <= '9') {
      if (c === '0' && skip === 0) return false;
      skip = skip * 10 + Number(c);
    } else {
      i += skip;
      skip = 0;
      if (word[i] !== c) return false;
      i++;
    }
  }
  return i + skip === word.length;
}

module.exports = { validWordAbbreviation };
