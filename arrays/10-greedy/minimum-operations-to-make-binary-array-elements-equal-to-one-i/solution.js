function minOperations(nums) {
  const a = [...nums];
  let flips = 0;
  for (let i = 0; i + 2 < a.length; i++) {
    if (a[i]) continue;
    a[i + 1] ^= 1;
    a[i + 2] ^= 1;
    flips++;
  }
  return a[a.length - 1] && a[a.length - 2] ? flips : -1;
}

module.exports = { minOperations };
