function numDecodingsWildcard(s) {
  const mod = 1000000007;
  const single = (c) => (c === '*' ? 9 : c === '0' ? 0 : 1);
  const pair = (a, b) => {
    let count = 0;
    for (let v = 10; v <= 26; v++) {
      const tens = String(Math.floor(v / 10));
      const ones = String(v % 10);
      if ((a === '*' || a === tens) && (b === ones || (b === '*' && ones !== '0'))) count++;
    }
    return count;
  };
  let twoBack = 0;
  let oneBack = 1;
  for (let i = 0; i < s.length; i++) {
    let current = oneBack * single(s[i]);
    if (i) current += twoBack * pair(s[i - 1], s[i]);
    twoBack = oneBack;
    oneBack = current % mod;
  }
  return oneBack;
}

module.exports = { numDecodingsWildcard };
