function originalDigits(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const result = new Array(10).fill(0);
  const order = [
    ['z', 'zero', 0], ['w', 'two', 2], ['u', 'four', 4], ['x', 'six', 6], ['g', 'eight', 8],
    ['h', 'three', 3], ['f', 'five', 5], ['s', 'seven', 7], ['o', 'one', 1], ['i', 'nine', 9],
  ];
  for (const [marker, word, digit] of order) {
    const times = count[marker] ?? 0;
    result[digit] = times;
    for (const c of word) count[c] = (count[c] ?? 0) - times;
  }
  return result.map((n, d) => String(d).repeat(n)).join('');
}

module.exports = { originalDigits };
