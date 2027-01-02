class Fenwick {
  constructor(n) {
    this.tree = new Array(n + 1).fill(0);
  }

  add(i, delta) {
    for (i++; i < this.tree.length; i += i & -i) this.tree[i] += delta;
  }

  // sum of the first i values
  sum(i) {
    let total = 0;
    for (; i > 0; i -= i & -i) total += this.tree[i];
    return total;
  }
}
function createSortedArray(instructions) {
  const tree = new Fenwick(Math.max(...instructions));
  let total = 0;
  instructions.forEach((x, i) => {
    total += Math.min(tree.sum(x - 1), i - tree.sum(x));
    tree.add(x - 1, 1);
  });
  return total % 1000000007;
}

module.exports = { createSortedArray };
