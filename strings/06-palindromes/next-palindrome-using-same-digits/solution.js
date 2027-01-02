function nextPalindrome(num) {
  const n = num.length;
  const half = [...num.slice(0, n >> 1)];
  let i = half.length - 2;
  while (i >= 0 && half[i] >= half[i + 1]) i--;
  if (i < 0) return '';
  let j = half.length - 1;
  while (half[j] <= half[i]) j--;
  [half[i], half[j]] = [half[j], half[i]];
  half.push(...half.splice(i + 1).reverse());
  const left = half.join('');
  return left + (n % 2 ? num[n >> 1] : '') + half.reverse().join('');
}

module.exports = { nextPalindrome };
