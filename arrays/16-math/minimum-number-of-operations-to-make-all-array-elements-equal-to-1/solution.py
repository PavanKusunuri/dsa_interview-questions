from math import gcd, inf

def min_operations(nums: list[int]) -> int:
    n = len(nums)
    if 1 in nums:
        return n - nums.count(1)
    shortest = inf
    for i in range(n):
        g = 0
        for j in range(i, n):
            g = gcd(g, nums[j])
            if g == 1:
                shortest = min(shortest, j - i)
                break
    return -1 if shortest == inf else shortest + n - 1
