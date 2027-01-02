def distinct_averages(nums: list[int]) -> int:
    s = sorted(nums)
    return len({s[i] + s[-1 - i] for i in range(len(s) // 2)})
