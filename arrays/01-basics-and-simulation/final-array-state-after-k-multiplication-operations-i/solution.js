function getFinalState(nums, k, multiplier) {
  const result = [...nums];
  for (let i = 0; i < k; i++) result[result.indexOf(Math.min(...result))] *= multiplier;
  return result;
}

module.exports = { getFinalState };
