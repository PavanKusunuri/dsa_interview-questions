def maximum_difference(nums: list[int]) -> int:
    low, best = nums[0], -1
    for x in nums[1:]:
        if x > low:
            best = max(best, x - low)
        low = min(low, x)
    return best
