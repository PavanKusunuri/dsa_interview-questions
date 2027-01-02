function maxActiveSectionsAfterTrade(s) {
  const zeros = (s.match(/0+/g) ?? []).map((block) => block.length);
  let gain = 0;
  for (let i = 1; i < zeros.length; i++) gain = Math.max(gain, zeros[i - 1] + zeros[i]);
  return s.split('1').length - 1 + gain;
}

module.exports = { maxActiveSectionsAfterTrade };
