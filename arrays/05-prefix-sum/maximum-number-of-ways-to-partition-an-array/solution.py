from collections import Counter
from itertools import accumulate

def ways_to_partition(nums: list[int], k: int) -> int:
    prefix = list(accumulate(nums))
    total = prefix[-1]
    right = Counter(prefix[:-1])
    left = Counter()
    best = right[total / 2]
    for i, x in enumerate(nums):
        d = k - x
        best = max(best, left[(total + d) / 2] + right[(total - d) / 2])
        if i < len(nums) - 1:
            right[prefix[i]] -= 1
            left[prefix[i]] += 1
    return best
