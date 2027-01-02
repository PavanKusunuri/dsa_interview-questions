function threeSumSmaller(nums, target) {
  const a = [...nums].sort((x, y) => x - y);
  let total = 0;
  for (let i = 0; i < a.length - 2; i++) {
    let left = i + 1;
    let right = a.length - 1;
    while (left < right) {
      if (a[i] + a[left] + a[right] < target) total += right - left++;
      else right--;
    }
  }
  return total;
}

module.exports = { threeSumSmaller };
