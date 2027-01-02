function pancakeSort(arr) {
  const a = [...arr];
  const flips = [];
  const flip = (k) => {
    for (let i = 0, j = k - 1; i < j; i++, j--) [a[i], a[j]] = [a[j], a[i]];
    flips.push(k);
  };
  for (let size = a.length; size > 1; size--) {
    const i = a.indexOf(size);
    if (i === size - 1) continue;
    flip(i + 1);
    flip(size);
  }
  return flips;
}

module.exports = { pancakeSort };
