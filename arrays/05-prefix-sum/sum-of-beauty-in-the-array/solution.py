from math import inf

def sum_of_beauties(nums: list[int]) -> int:
    n = len(nums)
    low = [inf] * (n + 1)
    for i in range(n - 1, -1, -1):
        low[i] = min(low[i + 1], nums[i])
    high, total = nums[0], 0
    for i in range(1, n - 1):
        if high < nums[i] < low[i + 1]:
            total += 2
        elif nums[i - 1] < nums[i] < nums[i + 1]:
            total += 1
        high = max(high, nums[i])
    return total
