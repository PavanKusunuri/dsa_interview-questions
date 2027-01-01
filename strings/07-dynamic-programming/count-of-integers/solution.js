function countIntegers(num1, num2, minSum, maxSum) {
  const mod = 1000000007;
  const upto = (limit) => {
    const memo = new Map();
    const count = (i, total, tight) => {
      if (total > maxSum) return 0;
      if (i === limit.length) return total >= minSum ? 1 : 0;
      const key = (i * 512 + total) * 2 + (tight ? 1 : 0);
      if (memo.has(key)) return memo.get(key);
      const top = tight ? Number(limit[i]) : 9;
      let result = 0;
      for (let d = 0; d <= top; d++) result = (result + count(i + 1, total + d, tight && d === top)) % mod;
      memo.set(key, result);
      return result;
    };
    return count(0, 0, true);
  };
  const digitSum = [...num1].reduce((a, d) => a + Number(d), 0);
  const first = digitSum >= minSum && digitSum <= maxSum ? 1 : 0;
  return (upto(num2) - upto(num1) + first + mod) % mod;
}

module.exports = { countIntegers };
