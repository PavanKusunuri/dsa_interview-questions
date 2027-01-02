function subsequencesWithMiddleMode(nums) {
  const left = new Map();
  const right = new Map();
  for (const x of nums) right.set(x, (right.get(x) ?? 0) + 1);
  const choose = (x) => (x * (x - 1)) / 2;
  let sLeft = 0;
  let sRight = [...right.values()].reduce((total, b) => total + choose(b), 0);
  let both = 0;
  let rightSquare = 0;
  let leftSquare = 0;
  const add = (u, sign) => {
    const a = left.get(u) ?? 0;
    const b = right.get(u);
    sLeft += sign * choose(a);
    sRight += sign * choose(b);
    both += sign * a * b;
    rightSquare += sign * a * b * b;
    leftSquare += sign * a * a * b;
  };
  const n = nums.length;
  let total = 0;
  nums.forEach((v, i) => {
    add(v, -1);
    right.set(v, right.get(v) - 1);
    const a = left.get(v) ?? 0;
    const b = right.get(v);
    const otherLeft = i - a;
    const otherRight = n - 1 - i - b;
    let ways = choose(i) * choose(n - 1 - i) - choose(otherLeft) * choose(otherRight);
    ways -= a * (otherLeft * sRight + otherRight * both - rightSquare);
    ways -= b * (otherRight * sLeft + otherLeft * both - leftSquare);
    total = (total + ways) % 1000000007;
    left.set(v, a + 1);
    add(v, 1);
  });
  return total;
}

module.exports = { subsequencesWithMiddleMode };
