function concatenatedDivisibility(nums, k) {
  const values = [...nums].sort((a, b) => a - b);
  const scale = values.map((x) => 10 ** String(x).length % k);
  const full = (1 << values.length) - 1;
  const chosen = [];
  const dead = new Set();
  const finish = (mask, remainder) => {
    if (mask === full) return remainder === 0;
    const key = mask * k + remainder;
    if (dead.has(key)) return false;
    for (let i = 0; i < values.length; i++) {
      if ((mask >> i) & 1) continue;
      chosen.push(values[i]);
      if (finish(mask | (1 << i), (remainder * scale[i] + values[i]) % k)) return true;
      chosen.pop();
    }
    dead.add(key);
    return false;
  };
  return finish(0, 0) ? chosen : [];
}

module.exports = { concatenatedDivisibility };
