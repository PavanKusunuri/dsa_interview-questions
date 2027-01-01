function countNonDecreasingNumbers(l, r, b) {
  const choose = (n, k) => {
    let result = 1n;
    for (let i = 0; i < Math.min(k, n - k); i++) result = (result * BigInt(n - i)) / BigInt(i + 1);
    return result;
  };
  const upto = (x) => {
    const digits = x === 0n ? [] : [...x.toString(b)].map(Number);
    let total = 0n;
    let previous = 0;
    for (let i = 0; i < digits.length; i++) {
      const remaining = digits.length - i - 1;
      for (let d = previous; d < digits[i]; d++) total += choose(remaining + b - 1 - d, remaining);
      if (digits[i] < previous) return total;
      previous = digits[i];
    }
    return total + 1n;
  };
  return Number((upto(BigInt(r)) - upto(BigInt(l) - 1n)) % 1000000007n);
}

module.exports = { countNonDecreasingNumbers };
