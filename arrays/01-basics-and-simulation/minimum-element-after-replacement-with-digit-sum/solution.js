function minElement(nums) {
  return Math.min(...nums.map((x) => [...String(x)].reduce((a, d) => a + Number(d), 0)));
}

module.exports = { minElement };
