def min_difference(nums: list[int]) -> int:
    if len(nums) <= 4:
        return 0
    s = sorted(nums)
    return min(s[-4 + i] - s[i] for i in range(4))
