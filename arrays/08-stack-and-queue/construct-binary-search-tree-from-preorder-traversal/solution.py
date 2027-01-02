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

def construct(preorder):
    root = TreeNode(preorder[0])
    stack = [root]
    for value in preorder[1:]:
        node, parent = TreeNode(value), None
        while stack and stack[-1].val < value:
            parent = stack.pop()
        if parent:
            parent.right = node
        else:
            stack[-1].left = node
        stack.append(node)
    return root


def bst_from_preorder(preorder: list[int]):
    return level_order(construct(preorder))
