class Node:
    def __init__(self, val: str, left: "Node | None" = None, right: "Node | None" = None):
        self.val, self.left, self.right = val, left, right


def exp_tree(s: str) -> Node:
    priority = {"(": 0, "+": 1, "-": 1, "*": 2, "/": 2}
    nodes: list[Node] = []
    operators: list[str] = []

    def combine() -> None:
        right, left = nodes.pop(), nodes.pop()
        nodes.append(Node(operators.pop(), left, right))

    for c in s:
        if c.isdigit():
            nodes.append(Node(c))
        elif c == "(":
            operators.append(c)
        elif c == ")":
            while operators[-1] != "(":
                combine()
            operators.pop()
        else:
            while operators and priority[operators[-1]] >= priority[c]:
                combine()
            operators.append(c)
    while operators:
        combine()
    return nodes[0]


def expression_postfix(s: str) -> str:
    def walk(node: Node | None) -> str:
        return walk(node.left) + walk(node.right) + node.val if node else ""

    return walk(exp_tree(s))
