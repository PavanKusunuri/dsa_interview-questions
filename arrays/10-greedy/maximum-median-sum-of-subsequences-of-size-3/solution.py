def maximum_median_sum(nums: list[int]) -> int:
    s = sorted(nums, reverse=True)
    return sum(s[1:2 * len(s) // 3:2])
