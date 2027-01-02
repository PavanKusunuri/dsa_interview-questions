function nextGreaterElement(nums1, nums2) {
  const greater = new Map();
  const stack = [];
  for (const x of nums2) {
    while (stack.length && stack[stack.length - 1] < x) greater.set(stack.pop(), x);
    stack.push(x);
  }
  return nums1.map((x) => greater.get(x) ?? -1);
}

module.exports = { nextGreaterElement };
