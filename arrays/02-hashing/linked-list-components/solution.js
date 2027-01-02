function numComponents(head, nums) {
  // LeetCode passes a linked list; the tests here pass its values
  let values = head;
  if (!Array.isArray(head)) {
    values = [];
    for (let node = head; node; node = node.next) values.push(node.val);
  }
  const chosen = new Set(nums);
  return values.filter((v, i) => chosen.has(v) && !chosen.has(values[i + 1])).length;
}

module.exports = { numComponents };
