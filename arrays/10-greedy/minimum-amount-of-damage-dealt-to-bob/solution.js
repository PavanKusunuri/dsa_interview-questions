function minDamage(power, damage, health) {
  const enemies = damage.map((d, i) => [d, Math.ceil(health[i] / power)]);
  enemies.sort((a, b) => b[0] * a[1] - a[0] * b[1]);
  let time = 0;
  let total = 0n;
  for (const [d, seconds] of enemies) {
    time += seconds;
    total += BigInt(d) * BigInt(time);
  }
  return Number(total);
}

module.exports = { minDamage };
