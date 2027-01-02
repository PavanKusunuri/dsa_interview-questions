def minimum_average(nums: list[int]) -> float:
    s = sorted(nums)
    return min(s[i] + s[-1 - i] for i in range(len(s) // 2)) / 2
