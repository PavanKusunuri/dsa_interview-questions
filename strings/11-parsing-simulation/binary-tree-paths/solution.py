class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def build(values):
    """A tree from LeetCode's level-order list, used by the tests."""
    nodes = [None if v is None else TreeNode(v) for v in values]
    children = iter(nodes[1:])
    for node in nodes:
        if node:
            node.left, node.right = next(children, None), next(children, None)
    return nodes[0] if nodes else None


def binary_tree_paths(root) -> list[str]:
    # LeetCode passes the root node; the tests here pass its level-order values
    if isinstance(root, list):
        root = build(root)
    result = []
    stack = [(root, "")] if root else []
    while stack:
        node, path = stack.pop()
        path += str(node.val)
        if not node.left and not node.right:
            result.append(path)
        for child in (node.right, node.left):
            if child:
                stack.append((child, path + "->"))
    return result
