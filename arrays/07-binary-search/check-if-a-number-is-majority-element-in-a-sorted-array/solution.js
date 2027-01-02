// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function isMajorityElement(nums, target) {
  return nums[lowerBound(nums, target) + (nums.length >> 1)] === target;
}

module.exports = { isMajorityElement };
