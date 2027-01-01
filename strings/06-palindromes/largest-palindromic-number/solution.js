function largestPalindromic(num) {
  const count = new Array(10).fill(0);
  for (const d of num) count[Number(d)]++;
  let half = '';
  for (let d = 9; d >= 0; d--) half += String(d).repeat(count[d] >> 1);
  half = half.replace(/^0+/, '');
  let middle = '';
  for (let d = 9; d >= 0 && !middle; d--) if (count[d] % 2) middle = String(d);
  return half + middle + [...half].reverse().join('') || '0';
}

module.exports = { largestPalindromic };
