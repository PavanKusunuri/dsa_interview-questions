function minJumps(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const factor = Array.from({ length: top + 1 }, (_, i) => i);
  for (let p = Math.floor(Math.sqrt(top)); p > 1; p--) {
    for (let m = p * p; m <= top; m += p) factor[m] = p;
  }
  const targets = new Map();
  nums.forEach((value, i) => {
    for (let x = value; x > 1; ) {
      const p = factor[x];
      if (!targets.has(p)) targets.set(p, []);
      targets.get(p).push(i);
      while (x % p === 0) x /= p;
    }
  });
  const n = nums.length;
  const seen = new Array(n).fill(false);
  seen[0] = true;
  let level = [0];
  for (let jumps = 0; level.length; jumps++) {
    const following = [];
    const visit = (j) => {
      if (j >= 0 && j < n && !seen[j]) {
        seen[j] = true;
        following.push(j);
      }
    };
    for (const i of level) {
      if (i === n - 1) return jumps;
      const x = nums[i];
      visit(i - 1);
      visit(i + 1);
      if (x > 1 && factor[x] === x && targets.has(x)) {
        for (const j of targets.get(x)) visit(j);
        targets.delete(x);
      }
    }
    level = following;
  }
}

module.exports = { minJumps };
