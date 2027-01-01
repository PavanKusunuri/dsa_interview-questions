function maximumNumber(num, change) {
  const chars = [...num];
  let started = false;
  for (let i = 0; i < chars.length; i++) {
    const d = Number(chars[i]);
    if (change[d] > d) {
      chars[i] = String(change[d]);
      started = true;
    } else if (change[d] < d && started) break;
  }
  return chars.join('');
}

module.exports = { maximumNumber };
