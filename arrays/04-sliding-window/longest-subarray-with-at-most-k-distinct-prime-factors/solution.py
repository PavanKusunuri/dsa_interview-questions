from collections import Counter
from math import isqrt

def longest_subarray(nums: list[int], k: int) -> int:
    top = max(nums)
    smallest = list(range(top + 1))
    for p in range(isqrt(top), 1, -1):
        smallest[p * p::p] = [p] * len(range(p * p, top + 1, p))

    def factors(x):
        while x > 1:
            p = smallest[x]
            yield p
            while x % p == 0:
                x //= p

    count = Counter()
    best = left = 0
    for right, x in enumerate(nums):
        for p in factors(x):
            count[p] += 1
        while len(count) > k:
            for p in factors(nums[left]):
                count[p] -= 1
                if not count[p]:
                    del count[p]
            left += 1
        best = max(best, right - left + 1)
    return best
