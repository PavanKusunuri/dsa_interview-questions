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


def get_directions(root, start_value: int, dest_value: int) -> str:
    # LeetCode passes the root node; the tests here pass its level-order values
    if isinstance(root, list):
        root = build(root)
    came_from = {root: None}
    found, stack = {}, [root]
    while stack:
        node = stack.pop()
        found[node.val] = node
        for move, child in (("L", node.left), ("R", node.right)):
            if child:
                came_from[child] = (node, move)
                stack.append(child)

    def moves_to(node) -> list[str]:
        moves = []
        while came_from[node]:
            node, move = came_from[node]
            moves.append(move)
        return moves[::-1]

    a, b = moves_to(found[start_value]), moves_to(found[dest_value])
    common = 0
    while common < min(len(a), len(b)) and a[common] == b[common]:
        common += 1
    return "U" * (len(a) - common) + "".join(b[common:])
