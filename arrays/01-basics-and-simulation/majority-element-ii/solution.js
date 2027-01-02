function majorityElement(nums) {
  let first = null;
  let second = null;
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if (x === first) a++;
    else if (x === second) b++;
    else if (a === 0) [first, a] = [x, 1];
    else if (b === 0) [second, b] = [x, 1];
    else {
      a--;
      b--;
    }
  }
  return [first, second].filter((v) => v !== null && nums.filter((x) => x === v).length > Math.floor(nums.length / 3));
}

module.exports = { majorityElement };
