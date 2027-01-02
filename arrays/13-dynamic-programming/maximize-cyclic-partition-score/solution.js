function maximumScore(nums, k) {
  const solve = (a) => {
    const done = new Array(k + 1).fill(0);
    const plus = new Array(k + 1).fill(-Infinity);
    const minus = new Array(k + 1).fill(-Infinity);
    a.forEach((x, i) => {
      for (let j = Math.min(k, i + 1); j > 0; j--) {
        plus[j] = Math.max(plus[j], done[j - 1] + x);
        minus[j] = Math.max(minus[j], done[j - 1] - x);
        done[j] = Math.max(done[j], plus[j] - x, minus[j] + x);
      }
    });
    return Math.max(...done);
  };
  const top = nums.indexOf(Math.max(...nums));
  return Math.max(...[top, top + 1].map((i) => solve([...nums.slice(i), ...nums.slice(0, i)])));
}

module.exports = { maximumScore };
