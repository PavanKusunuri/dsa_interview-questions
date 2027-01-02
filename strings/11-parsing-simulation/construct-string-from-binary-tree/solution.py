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


def tree2str(root) -> str:
    # LeetCode passes the root node; the tests here pass its level-order values
    if isinstance(root, list):
        root = build(root)

    def write(node) -> str:
        text = str(node.val)
        if node.left or node.right:
            text += f"({write(node.left) if node.left else ''})"
        if node.right:
            text += f"({write(node.right)})"
        return text

    return write(root) if root else ""
