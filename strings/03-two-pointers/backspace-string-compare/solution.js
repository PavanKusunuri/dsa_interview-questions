function backspaceCompare(s, t) {
  const nextIndex = (text, i) => {
    let skip = 0;
    for (; i >= 0; i--) {
      if (text[i] === '#') skip++;
      else if (skip) skip--;
      else break;
    }
    return i;
  };
  let i = s.length - 1;
  let j = t.length - 1;
  while (true) {
    i = nextIndex(s, i);
    j = nextIndex(t, j);
    if (i < 0 || j < 0) return i < 0 && j < 0;
    if (s[i--] !== t[j--]) return false;
  }
}

module.exports = { backspaceCompare };
