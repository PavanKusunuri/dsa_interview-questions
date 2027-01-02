from bisect import bisect_left, bisect_right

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

def build(values):
    nodes = [None if v is None else TreeNode(v) for v in values]
    children = iter(nodes[1:])
    for node in nodes:
        if node:
            node.left, node.right = next(children, None), next(children, None)
    return nodes[0] if nodes else None


def closest_nodes(root, queries: list[int]) -> list[list[int]]:
    # LeetCode passes the root node; the tests here pass a level-order list
    node = build(root) if isinstance(root, list) else root
    values, stack = [], []
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        values.append(node.val)
        node = node.right
    result = []
    for q in queries:
        i, j = bisect_right(values, q), bisect_left(values, q)
        result.append([values[i - 1] if i else -1, values[j] if j < len(values) else -1])
    return result
