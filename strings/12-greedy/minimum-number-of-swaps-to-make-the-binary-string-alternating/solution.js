function minSwapsAlternating(s) {
  const ones = s.split('1').length - 1;
  const zeros = s.length - ones;
  if (Math.abs(ones - zeros) > 1) return -1;
  const cost = (first) => [...s].filter((c, i) => (c === first) !== (i % 2 === 0)).length >> 1;
  if (ones === zeros) return Math.min(cost('0'), cost('1'));
  return cost(ones > zeros ? '1' : '0');
}

module.exports = { minSwapsAlternating };
