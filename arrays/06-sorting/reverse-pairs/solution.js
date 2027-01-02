function reversePairs(nums) {
  const sort = (values) => {
    if (values.length < 2) return [values, 0];
    const mid = values.length >> 1;
    const [left, a] = sort(values.slice(0, mid));
    const [right, b] = sort(values.slice(mid));
    let count = a + b;
    let j = 0;
    for (const x of left) {
      while (j < right.length && x > 2 * right[j]) j++;
      count += j;
    }
    return [[...left, ...right].sort((p, q) => p - q), count];
  };
  return sort(nums)[1];
}

module.exports = { reversePairs };
