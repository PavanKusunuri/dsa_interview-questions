class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def create_binary_tree(descriptions: list[list[int]]):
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
