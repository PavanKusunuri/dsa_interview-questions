function beautifulIndices(s, a, b, k) {
  const find = (word) => {
    const fail = new Array(word.length).fill(0);
    for (let i = 1, j = 0; i < word.length; i++) {
      while (j && word[i] !== word[j]) j = fail[j - 1];
      if (word[i] === word[j]) j++;
      fail[i] = j;
    }
    const found = [];
    for (let i = 0, j = 0; i < s.length; i++) {
      while (j && s[i] !== word[j]) j = fail[j - 1];
      if (s[i] === word[j]) j++;
      if (j === word.length) {
        found.push(i - j + 1);
        j = fail[j - 1];
      }
    }
    return found;
  };
  const others = find(b);
  const result = [];
  let p = 0;
  for (const i of find(a)) {
    while (p < others.length && others[p] < i - k) p++;
    if (p < others.length && others[p] <= i + k) result.push(i);
  }
  return result;
}

module.exports = { beautifulIndices };
