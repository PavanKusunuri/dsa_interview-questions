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


def del_nodes(root, to_delete: list[int]):
    # LeetCode passes a tree; the tests here pass its level-order values
    if isinstance(root, list):
        root = build(root)
    doomed, forest = set(to_delete), []

    def prune(node, is_root):
        if not node:
            return None
        gone = node.val in doomed
        if is_root and not gone:
            forest.append(node)
        node.left, node.right = prune(node.left, gone), prune(node.right, gone)
        return None if gone else node

    prune(root, True)
    return [level_order(node) for node in forest]
