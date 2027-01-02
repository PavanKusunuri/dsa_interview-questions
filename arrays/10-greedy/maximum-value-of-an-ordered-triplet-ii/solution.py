def maximum_triplet_value(nums: list[int]) -> int:
    best = high = difference = 0
    for x in nums:
        best = max(best, difference * x)
        difference = max(difference, high - x)
        high = max(high, x)
    return best
