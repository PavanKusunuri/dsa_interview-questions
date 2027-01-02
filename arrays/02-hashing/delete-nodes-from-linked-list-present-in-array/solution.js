function modifiedList(nums, head) {
  // `head` is a list node on LeetCode; the tests pass a plain array.
  const banned = new Set(nums);
  if (Array.isArray(head)) return head.filter((x) => !banned.has(x));
  let previous = null;
  for (let node = head; node; node = node.next) {
    if (!banned.has(node.val)) previous = node;
    else if (previous) previous.next = node.next;
    else head = node.next;
  }
  return head;
}

module.exports = { modifiedList };
