function makeArrayPositive(nums) {
  let changes = 0;
  let recent = [0];
  let highest = -Infinity;
  for (const x of nums) {
    recent.push(recent[recent.length - 1] + x);
    if (recent.length === 4) highest = Math.max(highest, recent.shift());
    if (recent[recent.length - 1] <= highest) {
      changes++;
      recent = [0];
      highest = -Infinity;
    }
  }
  return changes;
}

module.exports = { makeArrayPositive };
