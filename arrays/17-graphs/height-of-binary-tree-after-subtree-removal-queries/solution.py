from collections import defaultdict
from heapq import nlargest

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


def tree_queries(root, queries: list[int]) -> list[int]:
    # LeetCode passes the root node; the tests here pass a level-order list
    if isinstance(root, list):
        root = build(root)
    order = [(root, 0)]
    for node, d in order:
        order.extend((child, d + 1) for child in (node.left, node.right) if child)
    height, depth, levels = {}, {}, defaultdict(list)
    for node, d in reversed(order):
        h = max((height[child.val] + 1 for child in (node.left, node.right) if child), default=0)
        height[node.val], depth[node.val] = h, d
        levels[d].append(d + h)
    top = {d: nlargest(2, reach) for d, reach in levels.items()}
    result = []
    for q in queries:
        d = depth[q]
        best = top[d]
        if len(best) == 1:
            result.append(d - 1)
        else:
            result.append(best[1] if d + height[q] == best[0] else best[0])
    return result
