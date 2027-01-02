function maximizeGreatness(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let beaten = 0;
  for (const x of s) if (x > s[beaten]) beaten++;
  return beaten;
}

module.exports = { maximizeGreatness };
