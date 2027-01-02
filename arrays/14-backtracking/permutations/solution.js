function permute(nums) {
  if (nums.length <= 1) return [[...nums]];
  return nums.flatMap((x, i) => permute([...nums.slice(0, i), ...nums.slice(i + 1)]).map((rest) => [x, ...rest]));
}

module.exports = { permute };
