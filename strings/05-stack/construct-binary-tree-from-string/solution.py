import re

class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right


def str2tree(s: str) -> "TreeNode | None":
    stack: list = []
    root = None
    for token in re.findall(r"-?\d+|\)", s):
        if token == ")":
            stack.pop()
            continue
        node = TreeNode(int(token))
        if stack:
            parent = stack[-1]
            if parent.left:
                parent.right = node
            else:
                parent.left = node
        else:
            root = node
        stack.append(node)
    return root
