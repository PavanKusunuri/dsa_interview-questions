function minSwaps(nums, forbidden) {
  const total = new Map();
  for (const x of [...nums, ...forbidden]) total.set(x, (total.get(x) ?? 0) + 1);
  if ([...total.values()].some((c) => c > nums.length)) return -1;
  const bad = new Map();
  let count = 0;
  let largest = 0;
  nums.forEach((x, i) => {
    if (x !== forbidden[i]) return;
    count++;
    bad.set(x, (bad.get(x) ?? 0) + 1);
    largest = Math.max(largest, bad.get(x));
  });
  return Math.max(largest, Math.ceil(count / 2));
}

module.exports = { minSwaps };
