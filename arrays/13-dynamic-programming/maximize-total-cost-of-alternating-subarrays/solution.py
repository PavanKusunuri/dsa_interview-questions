from math import inf

def maximum_total_cost(nums: list[int]) -> int:
    added, removed = nums[0], -inf
    for x in nums[1:]:
        added, removed = max(added, removed) + x, added - x
    return max(added, removed)
