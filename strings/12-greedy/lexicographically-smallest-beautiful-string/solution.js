function smallestBeautifulString(s, k) {
  const word = [...s].map((c) => c.charCodeAt(0) - 97);
  const n = word.length;
  const clashes = (i, x) => word[i - 1] === x || word[i - 2] === x;
  for (let i = n - 1; i >= 0; i--) {
    for (let letter = word[i] + 1; letter < k; letter++) {
      if (clashes(i, letter)) continue;
      word[i] = letter;
      for (let j = i + 1; j < n; j++) word[j] = [0, 1, 2].find((x) => !clashes(j, x));
      return word.map((x) => String.fromCharCode(97 + x)).join('');
    }
  }
  return '';
}

module.exports = { smallestBeautifulString };
