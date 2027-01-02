def max_alternating_sum(nums: list[int]) -> int:
    added = subtracted = 0
    for x in nums:
        added, subtracted = max(added, subtracted + x), max(subtracted, added - x)
    return added
