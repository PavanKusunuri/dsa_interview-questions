function sumGame(num) {
  const half = num.length / 2;
  let diff = 0;
  let marks = 0;
  let total = 0;
  for (let i = 0; i < num.length; i++) {
    const sign = i < half ? 1 : -1;
    if (num[i] === '?') {
      marks += sign;
      total++;
    } else diff += sign * Number(num[i]);
  }
  return total % 2 === 1 || 2 * diff !== -9 * marks;
}

module.exports = { sumGame };
