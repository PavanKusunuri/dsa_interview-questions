function containsNearbyAlmostDuplicate(nums, indexDiff, valueDiff) {
  const width = valueDiff + 1;
  const buckets = new Map();
  for (let i = 0; i < nums.length; i++) {
    const key = Math.floor(nums[i] / width);
    for (const near of [key - 1, key, key + 1]) {
      if (buckets.has(near) && Math.abs(buckets.get(near) - nums[i]) <= valueDiff) return true;
    }
    buckets.set(key, nums[i]);
    if (i >= indexDiff) buckets.delete(Math.floor(nums[i - indexDiff] / width));
  }
  return false;
}

module.exports = { containsNearbyAlmostDuplicate };
