from collections import Counter
from math import inf

def min_length(nums: list[int], k: int) -> int:
    count = Counter()
    total = left = 0
    best = inf
    for right, x in enumerate(nums):
        if not count[x]:
            total += x
        count[x] += 1
        while total >= k:
            best = min(best, right - left + 1)
            count[nums[left]] -= 1
            if not count[nums[left]]:
                total -= nums[left]
            left += 1
    return best if best < inf else -1
