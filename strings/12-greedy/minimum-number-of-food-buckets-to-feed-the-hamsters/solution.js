function minimumBuckets(hamsters) {
  const cells = [...hamsters];
  let count = 0;
  for (let i = 0; i < cells.length; i++) {
    if (cells[i] !== 'H' || cells[i - 1] === 'B') continue;
    if (cells[i + 1] === '.') cells[i + 1] = 'B';
    else if (cells[i - 1] === '.') cells[i - 1] = 'B';
    else return -1;
    count++;
  }
  return count;
}

module.exports = { minimumBuckets };
