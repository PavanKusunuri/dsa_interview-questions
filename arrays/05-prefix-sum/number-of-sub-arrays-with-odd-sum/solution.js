function numOfSubarrays(arr) {
  const count = [1, 0];
  let parity = 0;
  let total = 0;
  for (const x of arr) {
    parity ^= x & 1;
    total = (total + count[parity ^ 1]) % 1000000007;
    count[parity]++;
  }
  return total;
}

module.exports = { numOfSubarrays };
