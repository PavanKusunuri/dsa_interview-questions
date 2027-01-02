function numberOfSubarrays(nums) {
  const stack = [];
  let total = 0;
  for (const x of nums) {
    while (stack.length && stack.at(-1)[0] < x) stack.pop();
    if (stack.length && stack.at(-1)[0] === x) stack.at(-1)[1]++;
    else stack.push([x, 1]);
    total += stack.at(-1)[1];
  }
  return total;
}

module.exports = { numberOfSubarrays };
