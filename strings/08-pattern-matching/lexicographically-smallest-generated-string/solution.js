function generateString(str1, str2) {
  const n = str1.length;
  const m = str2.length;
  const word = new Array(n + m - 1).fill('');
  for (let i = 0; i < n; i++) {
    if (str1[i] !== 'T') continue;
    for (let j = 0; j < m; j++) {
      if (word[i + j] && word[i + j] !== str2[j]) return '';
      word[i + j] = str2[j];
    }
  }
  const free = word.map((c) => !c);
  for (let i = 0; i < word.length; i++) if (free[i]) word[i] = 'a';
  for (let i = 0; i < n; i++) {
    if (str1[i] === 'T' || word.slice(i, i + m).join('') !== str2) continue;
    let j = i + m - 1;
    while (j >= i && !free[j]) j--;
    if (j < i) return '';
    word[j] = 'b';
  }
  return word.join('');
}

module.exports = { generateString };
