def max_ascending_sum(nums: list[int]) -> int:
    best = total = previous = 0
    for x in nums:
        total = total + x if x > previous else x
        previous = x
        best = max(best, total)
    return best
