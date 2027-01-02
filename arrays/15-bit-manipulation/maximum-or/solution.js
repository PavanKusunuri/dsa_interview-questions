function maximumOr(nums, k) {
  const values = nums.map(BigInt);
  const suffix = new Array(values.length + 1).fill(0n);
  for (let i = values.length - 1; i >= 0; i--) suffix[i] = suffix[i + 1] | values[i];
  let prefix = 0n;
  let best = 0n;
  values.forEach((x, i) => {
    const total = prefix | (x << BigInt(k)) | suffix[i + 1];
    if (total > best) best = total;
    prefix |= x;
  });
  return Number(best);
}

module.exports = { maximumOr };
