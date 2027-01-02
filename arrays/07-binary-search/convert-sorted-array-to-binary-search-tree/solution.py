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

def construct(nums, low, high):
    if low > high:
        return None
    mid = (low + high + 1) // 2
    return TreeNode(nums[mid], construct(nums, low, mid - 1), construct(nums, mid + 1, high))


def sorted_array_to_b_s_t(nums: list[int]):
    return level_order(construct(nums, 0, len(nums) - 1))
