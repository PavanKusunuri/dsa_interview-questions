function minimumPairRemoval(nums) {
  const a = [...nums];
  let operations = 0;
  while (a.some((x, i) => i && a[i - 1] > x)) {
    let at = 0;
    for (let i = 1; i + 1 < a.length; i++) if (a[i] + a[i + 1] < a[at] + a[at + 1]) at = i;
    a.splice(at, 2, a[at] + a[at + 1]);
    operations++;
  }
  return operations;
}

module.exports = { minimumPairRemoval };
