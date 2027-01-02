function minImpossibleOR(nums) {
  const have = new Set(nums);
  let x = 1;
  while (have.has(x)) x *= 2;
  return x;
}

module.exports = { minImpossibleOR };
