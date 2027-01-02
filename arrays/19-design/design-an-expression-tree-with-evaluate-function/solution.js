const OPERATIONS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => Math.trunc(a / b),
};

class NumberNode {
  constructor(value) {
    this.value = value;
  }

  evaluate() {
    return this.value;
  }
}

class OperatorNode {
  constructor(symbol, left, right) {
    this.apply = OPERATIONS[symbol];
    this.left = left;
    this.right = right;
  }

  evaluate() {
    return this.apply(this.left.evaluate(), this.right.evaluate());
  }
}

class TreeBuilder {
  buildTree(postfix) {
    const stack = [];
    for (const token of postfix) {
      if (token in OPERATIONS) {
        const right = stack.pop();
        const left = stack.pop();
        stack.push(new OperatorNode(token, left, right));
      } else stack.push(new NumberNode(Number(token)));
    }
    return stack[0];
  }
}

function evaluatePostfix(postfix) {
  return new TreeBuilder().buildTree(postfix).evaluate();
}

module.exports = { evaluatePostfix };
