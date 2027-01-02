from math import inf

def max_value(nums: list[int]) -> list[int]:
    n = len(nums)
    low_after = [inf] * (n + 1)
    for i in range(n - 1, -1, -1):
        low_after[i] = min(low_after[i + 1], nums[i])
    result = []
    start, top = 0, 0
    for i, x in enumerate(nums):
        top = max(top, x)
        if top <= low_after[i + 1]:
            result += [top] * (i + 1 - start)
            start, top = i + 1, 0
    return result
