function reinitializePermutation(n) {
  let position = 1;
  let steps = 0;
  do {
    position = position % 2 === 0 ? position / 2 : n / 2 + (position - 1) / 2;
    steps++;
  } while (position !== 1);
  return steps;
}

module.exports = { reinitializePermutation };
