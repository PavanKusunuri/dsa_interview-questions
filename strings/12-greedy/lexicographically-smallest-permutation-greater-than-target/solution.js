function lexGreaterPermutation(s, target) {
  const left = new Array(26).fill(0);
  const code = (c) => c.charCodeAt(0) - 97;
  for (const c of s) left[code(c)]++;
  let used = 0;
  while (used < target.length && left[code(target[used])]) left[code(target[used++])]--;
  for (let i = used; i >= 0; i--) {
    if (i < used) left[code(target[i])]++;
    if (i === target.length) continue;
    for (let c = code(target[i]) + 1; c < 26; c++) {
      if (!left[c]) continue;
      left[c]--;
      const rest = left.map((n, k) => String.fromCharCode(97 + k).repeat(n)).join('');
      return target.slice(0, i) + String.fromCharCode(97 + c) + rest;
    }
  }
  return '';
}

module.exports = { lexGreaterPermutation };
