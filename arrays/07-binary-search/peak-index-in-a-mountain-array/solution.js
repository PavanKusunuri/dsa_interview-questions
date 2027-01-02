function peakIndexInMountainArray(arr) {
  let low = 0;
  let high = arr.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (arr[mid] < arr[mid + 1]) low = mid + 1;
    else high = mid;
  }
  return low;
}

module.exports = { peakIndexInMountainArray };
