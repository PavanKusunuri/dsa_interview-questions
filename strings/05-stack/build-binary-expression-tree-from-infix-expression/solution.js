class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function expTree(s) {
  const priority = { '(': 0, '+': 1, '-': 1, '*': 2, '/': 2 };
  const nodes = [];
  const operators = [];
  const combine = () => {
    const right = nodes.pop();
    const left = nodes.pop();
    nodes.push(new Node(operators.pop(), left, right));
  };
  for (const c of s) {
    if (c >= '0' && c <= '9') nodes.push(new Node(c));
    else if (c === '(') operators.push(c);
    else if (c === ')') {
      while (operators[operators.length - 1] !== '(') combine();
      operators.pop();
    } else {
      while (operators.length && priority[operators[operators.length - 1]] >= priority[c]) combine();
      operators.push(c);
    }
  }
  while (operators.length) combine();
  return nodes[0];
}

function expressionPostfix(s) {
  const walk = (node) => (node ? walk(node.left) + walk(node.right) + node.val : '');
  return walk(expTree(s));
}

module.exports = { expressionPostfix };
