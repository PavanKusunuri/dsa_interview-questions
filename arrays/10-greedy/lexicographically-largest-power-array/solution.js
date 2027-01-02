function largestPower(nums) {
  const blocks = [nums];
  const power = [];
  for (let bit = 14; bit >= 0; bit--) {
    let length = 0;
    for (let i = 0; i < blocks.length; i++) {
      const having = blocks[i].filter((x) => (x >> bit) & 1);
      length += having.length;
      if (having.length === blocks[i].length) continue;
      if (having.length) blocks.splice(i, 1, having, blocks[i].filter((x) => !((x >> bit) & 1)));
      break;
    }
    power.push(length);
  }
  return power;
}

module.exports = { largestPower };
