def can_choose(groups: list[list[int]], nums: list[int]) -> bool:
    start = 0
    for group in groups:
        while start + len(group) <= len(nums) and nums[start:start + len(group)] != group:
            start += 1
        if start + len(group) > len(nums):
            return False
        start += len(group)
    return True
