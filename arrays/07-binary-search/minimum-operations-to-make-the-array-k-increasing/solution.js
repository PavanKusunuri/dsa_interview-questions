// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function kIncreasing(arr, k) {
  let changes = 0;
  for (let start = 0; start < k; start++) {
    const tails = [];
    let length = 0;
    for (let i = start; i < arr.length; i += k) {
      tails[upperBound(tails, arr[i])] = arr[i];
      length++;
    }
    changes += length - tails.length;
  }
  return changes;
}

module.exports = { kIncreasing };
