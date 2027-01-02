from collections import Counter
from math import gcd

def number_of_subsequences(nums: list[int]) -> int:
    n = len(nums)
    seen = Counter()
    total = 0
    for r in range(4, n - 2):
        q = r - 2
        for p in range(q - 1):
            g = gcd(nums[p], nums[q])
            seen[nums[p] // g, nums[q] // g] += 1
        for s in range(r + 2, n):
            g = gcd(nums[s], nums[r])
            total += seen[nums[s] // g, nums[r] // g]
    return total
