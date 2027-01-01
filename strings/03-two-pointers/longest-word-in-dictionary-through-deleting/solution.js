function findLongestWord(s, dictionary) {
  let best = '';
  for (const word of dictionary) {
    if (word.length < best.length || (word.length === best.length && word >= best)) continue;
    let i = 0;
    for (const c of s) {
      if (c === word[i]) i++;
    }
    if (i === word.length) best = word;
  }
  return best;
}

module.exports = { findLongestWord };
