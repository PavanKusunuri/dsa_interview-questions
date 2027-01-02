function nextLargerNodes(head) {
  // LeetCode passes a linked list; the tests here pass its values
  let values = head;
  if (!Array.isArray(head)) {
    values = [];
    for (let node = head; node; node = node.next) values.push(node.val);
  }
  const result = new Array(values.length).fill(0);
  const stack = [];
  values.forEach((x, i) => {
    while (stack.length && values[stack[stack.length - 1]] < x) result[stack.pop()] = x;
    stack.push(i);
  });
  return result;
}

module.exports = { nextLargerNodes };
