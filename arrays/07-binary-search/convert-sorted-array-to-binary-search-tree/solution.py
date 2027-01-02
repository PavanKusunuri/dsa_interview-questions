class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def construct(nums, low, high):
    if low > high:
        return None
    mid = (low + high + 1) // 2
    return TreeNode(nums[mid], construct(nums, low, mid - 1), construct(nums, mid + 1, high))


def sorted_array_to_b_s_t(nums: list[int]):
    return construct(nums, 0, len(nums) - 1)
