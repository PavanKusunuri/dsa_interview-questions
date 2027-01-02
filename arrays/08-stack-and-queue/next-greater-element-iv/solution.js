function secondGreaterElement(nums) {
  const result = new Array(nums.length).fill(-1);
  const waiting = [];
  const once = [];
  nums.forEach((x, i) => {
    while (once.length && nums[once[once.length - 1]] < x) result[once.pop()] = x;
    const moved = [];
    while (waiting.length && nums[waiting[waiting.length - 1]] < x) moved.push(waiting.pop());
    while (moved.length) once.push(moved.pop());
    waiting.push(i);
  });
  return result;
}

module.exports = { secondGreaterElement };
