function lexPalindromicPermutation(s, target) {
  const count = new Array(26).fill(0);
  const code = (c) => c.charCodeAt(0) - 97;
  const letter = (k) => String.fromCharCode(97 + k);
  for (const c of s) count[code(c)]++;
  const odd = count.map((v, k) => (v % 2 ? letter(k) : '')).join('');
  if (odd.length > 1) return '';
  const left = count.map((v) => v >> 1);
  const mirror = (half) => half + odd + [...half].reverse().join('');
  const h = s.length >> 1;
  let used = 0;
  while (used < h && left[code(target[used])]) left[code(target[used++])]--;
  if (used === h) {
    const palindrome = mirror(target.slice(0, h));
    if (palindrome > target) return palindrome;
  }
  for (let i = used; i >= 0; i--) {
    if (i < used) left[code(target[i])]++;
    if (i >= h) continue;
    for (let c = code(target[i]) + 1; c < 26; c++) {
      if (!left[c]) continue;
      left[c]--;
      const rest = left.map((n, k) => letter(k).repeat(n)).join('');
      return mirror(target.slice(0, i) + letter(c) + rest);
    }
  }
  return '';
}

module.exports = { lexPalindromicPermutation };
