function nextGreaterElement(n) {
  const d = String(n).split('');
  let i = d.length - 2;
  while (i >= 0 && d[i] >= d[i + 1]) i--;
  if (i < 0) return -1;
  let j = d.length - 1;
  while (d[j] <= d[i]) j--;
  [d[i], d[j]] = [d[j], d[i]];
  const value = Number([...d.slice(0, i + 1), ...d.slice(i + 1).reverse()].join(''));
  return value < 2 ** 31 ? value : -1;
}

module.exports = { nextGreaterElement };
