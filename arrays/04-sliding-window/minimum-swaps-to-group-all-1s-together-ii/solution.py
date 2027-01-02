def min_swaps(nums: list[int]) -> int:
    ones, n = sum(nums), len(nums)
    window = best = sum(nums[:ones])
    for i in range(ones, n + ones):
        window += nums[i % n] - nums[(i - ones) % n]
        best = max(best, window)
    return ones - best
