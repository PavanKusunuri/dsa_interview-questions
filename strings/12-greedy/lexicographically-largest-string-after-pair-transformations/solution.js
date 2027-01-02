function largestString(nums) {
  return nums.map((x) => {
    let word = 'z'.repeat(x >> 25);
    for (let bit = 24; bit >= 0; bit--) {
      if ((x >> bit) & 1) word += String.fromCharCode(97 + bit);
    }
    return word;
  });
}

module.exports = { largestString };
