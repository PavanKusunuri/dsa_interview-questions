const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function maximumScore(nums, k) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const score = new Array(top + 1).fill(0);
  for (let p = 2; p <= top; p++) {
    if (!score[p]) for (let m = p; m <= top; m += p) score[m]++;
  }
  const n = nums.length;
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);
  const stack = [];
  nums.forEach((x, i) => {
    while (stack.length && score[nums[stack[stack.length - 1]]] < score[x]) right[stack.pop()] = i;
    if (stack.length) left[i] = stack[stack.length - 1];
    stack.push(i);
  });
  let answer = 1;
  for (const i of nums.map((_, i) => i).sort((a, b) => nums[b] - nums[a])) {
    const take = Math.min(k, (i - left[i]) * (right[i] - i));
    let base = nums[i];
    for (let e = take; e > 0; e = Math.floor(e / 2)) {
      if (e % 2) answer = mulmod(answer, base);
      base = mulmod(base, base);
    }
    k -= take;
    if (!k) break;
  }
  return answer;
}

module.exports = { maximumScore };
