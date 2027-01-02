function minUnlockedIndices(nums, locked) {
  const first2 = nums.indexOf(2);
  const first3 = nums.indexOf(3);
  const last1 = nums.lastIndexOf(1);
  const last2 = nums.lastIndexOf(2);
  if (first3 >= 0 && first3 < last1) return -1;
  const inside = (i, first, last) => first >= 0 && first <= i && i < last;
  return nums.reduce((total, _, i) => total + (inside(i, first2, last1) || inside(i, first3, last2) ? locked[i] : 0), 0);
}

module.exports = { minUnlockedIndices };
