function subsequencesWithMiddleMode(nums) {
  const n = nums.length;
  const left = new Map();
  const right = new Map();
  for (const x of nums) right.set(x, (right.get(x) ?? 0) + 1);
  const choose = (c) => (c * (c - 1n)) / 2n;
  let pairsLeft = 0n;
  let pairsRight = 0n;
  for (const c of right.values()) pairsRight += choose(BigInt(c));
  let mixed = 0n;
  let weightedRight = 0n;
  let weightedLeft = 0n;
  let total = 0n;
  const terms = (v) => {
    const a = BigInt(left.get(v) ?? 0);
    const b = BigInt(right.get(v) ?? 0);
    return [choose(a), choose(b), a * b, a * b * b, b * a * a];
  };
  const move = (v, fromLeft, fromRight) => {
    const old = terms(v);
    left.set(v, (left.get(v) ?? 0) + fromLeft);
    right.set(v, right.get(v) + fromRight);
    const next = terms(v);
    pairsLeft += next[0] - old[0];
    pairsRight += next[1] - old[1];
    mixed += next[2] - old[2];
    weightedRight += next[3] - old[3];
    weightedLeft += next[4] - old[4];
  };
  nums.forEach((x, index) => {
    move(x, 0, -1);
    const m = BigInt(index);
    const after = BigInt(n - index - 1);
    const l = BigInt(left.get(x) ?? 0);
    const r = BigInt(right.get(x));
    const count = choose(m) * choose(after) - choose(m - l) * choose(after - r);
    const other = mixed - l * r;
    const badLeft = (m - l) * (pairsRight - choose(r)) + (after - r) * other - (weightedRight - l * r * r);
    const badRight = (after - r) * (pairsLeft - choose(l)) + (m - l) * other - (weightedLeft - r * l * l);
    total += count - l * badLeft - r * badRight;
    move(x, 1, 0);
  });
  return Number(total % 1000000007n);
}

module.exports = { subsequencesWithMiddleMode };
