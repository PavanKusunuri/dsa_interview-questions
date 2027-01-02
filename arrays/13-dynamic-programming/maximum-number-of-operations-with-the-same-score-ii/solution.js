function maxOperations(nums) {
  const n = nums.length;
  const solve = (score) => {
    let older = new Array(n + 1).fill(0);
    let newer = new Array(n).fill(0);
    for (let length = 2; length <= n; length++) {
      const row = [];
      for (let i = 0; i + length <= n; i++) {
        const end = i + length - 1;
        let best = 0;
        if (nums[i] + nums[i + 1] === score) best = older[i + 2] + 1;
        if (nums[end - 1] + nums[end] === score) best = Math.max(best, older[i] + 1);
        if (nums[i] + nums[end] === score) best = Math.max(best, older[i + 1] + 1);
        row.push(best);
      }
      [older, newer] = [newer, row];
    }
    return newer[0];
  };
  return Math.max(...[nums[0] + nums[1], nums[n - 1] + nums[n - 2], nums[0] + nums[n - 1]].map(solve));
}

module.exports = { maxOperations };
