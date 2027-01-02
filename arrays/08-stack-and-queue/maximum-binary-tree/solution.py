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

def construct(nums):
    stack = []
    for x in nums:
        node = TreeNode(x)
        while stack and stack[-1].val < x:
            node.left = stack.pop()
        if stack:
            stack[-1].right = node
        stack.append(node)
    return stack[0]


def construct_maximum_binary_tree(nums: list[int]):
    return level_order(construct(nums))
