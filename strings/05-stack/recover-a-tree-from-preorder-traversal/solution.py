import re

class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right


def recover_from_preorder(traversal: str) -> "TreeNode":
    stack: list = []
    for dashes, value in re.findall(r"(-*)(\d+)", traversal):
        del stack[len(dashes):]
        node = TreeNode(int(value))
        if stack:
            parent = stack[-1]
            if parent.left:
                parent.right = node
            else:
                parent.left = node
        stack.append(node)
    return stack[0]
