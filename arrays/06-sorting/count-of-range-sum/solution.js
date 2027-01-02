function countRangeSum(nums, lower, upper) {
  const sort = (values) => {
    if (values.length < 2) return [values, 0];
    const mid = values.length >> 1;
    const [left, a] = sort(values.slice(0, mid));
    const [right, b] = sort(values.slice(mid));
    let count = a + b;
    let low = 0;
    let high = 0;
    for (const x of left) {
      while (low < right.length && right[low] - x < lower) low++;
      while (high < right.length && right[high] - x <= upper) high++;
      count += high - low;
    }
    return [[...left, ...right].sort((p, q) => p - q), count];
  };
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  return sort(prefix)[1];
}

module.exports = { countRangeSum };
