function maximumXor(s, t) {
  const ones = t.split('1').length - 1;
  const left = [t.length - ones, ones];
  let result = '';
  for (const c of s) {
    const bit = Number(c);
    const use = left[1 - bit] ? 1 - bit : bit;
    left[use]--;
    result += bit ^ use;
  }
  return result;
}

module.exports = { maximumXor };
