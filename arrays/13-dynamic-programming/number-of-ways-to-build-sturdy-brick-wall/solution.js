function buildWall(height, width, bricks) {
  const MOD = 1000000007;
  const rows = [];
  const fill = (position, joints) => {
    for (const brick of bricks) {
      const end = position + brick;
      if (end === width) rows.push(joints);
      else if (end < width) fill(end, joints | (1 << end));
    }
  };
  fill(0, 0);
  const allowed = rows.map((a) => rows.map((b, j) => [b, j]).filter(([b]) => !(a & b)).map((pair) => pair[1]));
  let ways = rows.map(() => 1);
  for (let h = 1; h < height; h++) ways = allowed.map((list) => list.reduce((total, j) => (total + ways[j]) % MOD, 0));
  return ways.reduce((total, w) => (total + w) % MOD, 0);
}

module.exports = { buildWall };
