function findLatestStep(arr, m) {
  const n = arr.length;
  const length = new Array(n + 2).fill(0);
  const count = new Array(n + 1).fill(0);
  let latest = -1;
  arr.forEach((i, index) => {
    const left = length[i - 1];
    const right = length[i + 1];
    const size = left + right + 1;
    length[i - left] = length[i + right] = length[i] = size;
    count[left]--;
    count[right]--;
    count[size]++;
    if (count[m] > 0) latest = index + 1;
  });
  return latest;
}

module.exports = { findLatestStep };
