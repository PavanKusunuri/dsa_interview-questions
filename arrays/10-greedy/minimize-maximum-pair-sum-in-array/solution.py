def min_pair_sum(nums: list[int]) -> int:
    s = sorted(nums)
    return max(s[i] + s[-1 - i] for i in range(len(s) // 2))
