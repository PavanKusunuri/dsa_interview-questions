function onceTwice(nums) {
  const count = (keep) => {
    let ones = 0;
    let twos = 0;
    for (const x of nums) {
      if (!keep(x)) continue;
      [ones, twos] = [(ones & ~x) | (~ones & ~twos & x), (twos & ~x) | (ones & x)];
    }
    return [ones, twos];
  };
  const [ones, twos] = count(() => true);
  const bit = (ones | twos) & -(ones | twos);
  const have = count((x) => x & bit);
  const lack = count((x) => !(x & bit));
  return ones & bit ? [have[0], lack[1]] : [lack[0], have[1]];
}

module.exports = { onceTwice };
