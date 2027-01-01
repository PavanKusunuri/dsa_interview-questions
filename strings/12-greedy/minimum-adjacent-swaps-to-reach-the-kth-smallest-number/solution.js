function getMinSwaps(num, k) {
  const target = [...num];
  for (let step = 0; step < k; step++) {
    let i = target.length - 2;
    while (target[i] >= target[i + 1]) i--;
    let j = target.length - 1;
    while (target[j] <= target[i]) j--;
    [target[i], target[j]] = [target[j], target[i]];
    for (let a = i + 1, b = target.length - 1; a < b; a++, b--) {
      [target[a], target[b]] = [target[b], target[a]];
    }
  }
  const current = [...num];
  let swaps = 0;
  target.forEach((wanted, i) => {
    const j = current.indexOf(wanted, i);
    swaps += j - i;
    current.splice(i, 0, ...current.splice(j, 1));
  });
  return swaps;
}

module.exports = { getMinSwaps };
