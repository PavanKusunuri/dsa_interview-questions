class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right


def level_order(root: "TreeNode | None") -> list:
    """LeetCode's level-order form, used by the tests."""
    result, queue = [], [root]
    for node in queue:
        result.append(node.val if node else None)
        if node:
            queue += [node.left, node.right]
    while result and result[-1] is None:
        result.pop()
    return result

def construct(descriptions):
    nodes = {}
    children = set()
    for parent, child, is_left in descriptions:
        top = nodes.setdefault(parent, TreeNode(parent))
        below = nodes.setdefault(child, TreeNode(child))
        if is_left:
            top.left = below
        else:
            top.right = below
        children.add(child)
    return next(node for value, node in nodes.items() if value not in children)


def create_binary_tree(descriptions: list[list[int]]):
    return level_order(construct(descriptions))
