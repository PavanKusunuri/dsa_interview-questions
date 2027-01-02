function missingMultiple(nums, k) {
  const present = new Set(nums);
  let x = k;
  while (present.has(x)) x += k;
  return x;
}

module.exports = { missingMultiple };
