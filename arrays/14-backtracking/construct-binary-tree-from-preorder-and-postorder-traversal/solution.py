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

def construct(preorder, postorder):
    root = TreeNode(preorder[0])
    stack, done = [root], 0
    for value in preorder[1:]:
        while stack[-1].val == postorder[done]:
            stack.pop()
            done += 1
        node = TreeNode(value)
        if stack[-1].left:
            stack[-1].right = node
        else:
            stack[-1].left = node
        stack.append(node)
    return root


def construct_from_pre_post(preorder: list[int], postorder: list[int]):
    return level_order(construct(preorder, postorder))
