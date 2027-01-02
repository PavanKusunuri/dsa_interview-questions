function circularArrayLoop(nums) {
  const n = nums.length;
  const mark = new Array(n).fill(0);
  for (let start = 0; start < n; start++) {
    let i = start;
    const forward = nums[start] > 0;
    while (!mark[i] && nums[i] > 0 === forward && nums[i] % n) {
      mark[i] = start + 1;
      i = (((i + nums[i]) % n) + n) % n;
    }
    if (mark[i] === start + 1) return true;
  }
  return false;
}

module.exports = { circularArrayLoop };
