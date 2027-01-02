class Node:
    def evaluate(self) -> int:
        raise NotImplementedError


class Number(Node):
    def __init__(self, value):
        self.value = value

    def evaluate(self) -> int:
        return self.value


class Operator(Node):
    OPERATIONS = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: int(a / b),
    }

    def __init__(self, symbol, left, right):
        self.apply, self.left, self.right = self.OPERATIONS[symbol], left, right

    def evaluate(self) -> int:
        return self.apply(self.left.evaluate(), self.right.evaluate())


class TreeBuilder:
    def build_tree(self, postfix: list[str]) -> Node:
        stack = []
        for token in postfix:
            if token in Operator.OPERATIONS:
                right, left = stack.pop(), stack.pop()
                stack.append(Operator(token, left, right))
            else:
                stack.append(Number(int(token)))
        return stack[0]


def evaluate_postfix(postfix):
    return TreeBuilder().build_tree(postfix).evaluate()
