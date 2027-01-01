function nextPermutation(s) {
  const chars = s.split('');
  let i = chars.length - 2;
  while (i >= 0 && chars[i] >= chars[i + 1]) i--;
  if (i >= 0) {
    let j = chars.length - 1;
    while (chars[j] <= chars[i]) j--;
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return [...chars.slice(0, i + 1), ...chars.slice(i + 1).reverse()].join('');
}

module.exports = { nextPermutation };
