function numDecodings(s) {
  let twoBack = 0;
  let oneBack = 1;
  for (let i = 0; i < s.length; i++) {
    let current = s[i] !== '0' ? oneBack : 0;
    if (i) {
      const pair = Number(s.slice(i - 1, i + 1));
      if (pair >= 10 && pair <= 26) current += twoBack;
    }
    twoBack = oneBack;
    oneBack = current;
  }
  return s.length ? oneBack : 0;
}

module.exports = { numDecodings };
