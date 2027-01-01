function multiply(num1, num2) {
  const result = new Array(num1.length + num2.length).fill(0);
  for (let i = num1.length - 1; i >= 0; i--) {
    for (let j = num2.length - 1; j >= 0; j--) {
      const total = num1[i] * num2[j] + result[i + j + 1];
      result[i + j + 1] = total % 10;
      result[i + j] += Math.floor(total / 10);
    }
  }
  return result.join('').replace(/^0+/, '') || '0';
}

module.exports = { multiply };
