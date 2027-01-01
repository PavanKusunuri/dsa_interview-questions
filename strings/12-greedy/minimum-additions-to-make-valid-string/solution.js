function addMinimum(word) {
  let groups = 0;
  let previous = 'c';
  for (const c of word) {
    if (c <= previous) groups++;
    previous = c;
  }
  return 3 * groups - word.length;
}

module.exports = { addMinimum };
