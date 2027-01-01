function areNumbersAscending(s) {
  const numbers = s.split(' ').filter((t) => /^\d+$/.test(t)).map(Number);
  return numbers.every((x, i) => i === 0 || numbers[i - 1] < x);
}

module.exports = { areNumbersAscending };
