function removeDigit(number, digit) {
  let best = '';
  for (let i = 0; i < number.length; i++) {
    if (number[i] !== digit) continue;
    const candidate = number.slice(0, i) + number.slice(i + 1);
    if (candidate > best) best = candidate;
  }
  return best;
}

module.exports = { removeDigit };
