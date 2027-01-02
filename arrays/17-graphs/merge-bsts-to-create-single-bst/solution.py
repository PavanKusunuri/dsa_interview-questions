from math import inf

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


def can_merge(trees):
    # LeetCode passes tree roots; the tests here pass level-order value lists
    trees = [build(t) if isinstance(t, list) else t for t in trees]
    leaves = {child.val for t in trees for child in (t.left, t.right) if child}
    tops = [t for t in trees if t.val not in leaves]
    if len(tops) != 1:
        return []
    by_value = {t.val: t for t in trees}
    del by_value[tops[0].val]
    stack = [(tops[0], 0, inf)]
    while stack:
        node, low, high = stack.pop()
        if not low < node.val < high:
            return []
        if not node.left and not node.right and node.val in by_value:
            other = by_value.pop(node.val)
            node.left, node.right = other.left, other.right
        if node.left:
            stack.append((node.left, low, node.val))
        if node.right:
            stack.append((node.right, node.val, high))
    return [] if by_value else level_order(tops[0])
