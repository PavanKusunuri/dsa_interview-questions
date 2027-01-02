function maximizeXorAndXor(nums) {
  const size = 1 << nums.length;
  const together = new Int32Array(size);
  const odd = new Int32Array(size);
  const either = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) {
    const x = nums[31 - Math.clz32(mask & -mask)];
    const rest = mask & (mask - 1);
    together[mask] = rest ? together[rest] & x : x;
    odd[mask] = odd[rest] ^ x;
    either[mask] = either[rest] | x;
  }
  let best = 0;
  const basis = new Int32Array(31);
  for (let b = 0; b < size; b++) {
    const rest = (size - 1) ^ b;
    const x = odd[rest];
    const base = together[b] + x;
    if (base + 2 * (either[rest] & ~x) <= best) continue;
    basis.fill(0);
    for (let left = rest; left; left &= left - 1) {
      let v = nums[31 - Math.clz32(left & -left)] & ~x;
      while (v) {
        const high = 31 - Math.clz32(v);
        if (!basis[high]) {
          basis[high] = v;
          break;
        }
        v ^= basis[high];
      }
    }
    let gain = 0;
    for (let i = 30; i >= 0; i--) if ((gain ^ basis[i]) > gain) gain ^= basis[i];
    best = Math.max(best, base + 2 * gain);
  }
  return best;
}

module.exports = { maximizeXorAndXor };
