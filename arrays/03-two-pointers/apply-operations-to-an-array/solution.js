function applyOperations(nums) {
  const values = [...nums];
  for (let i = 0; i + 1 < values.length; i++) {
    if (values[i] === values[i + 1]) {
      values[i] *= 2;
      values[i + 1] = 0;
    }
  }
  const kept = values.filter((x) => x);
  return [...kept, ...new Array(values.length - kept.length).fill(0)];
}

module.exports = { applyOperations };
