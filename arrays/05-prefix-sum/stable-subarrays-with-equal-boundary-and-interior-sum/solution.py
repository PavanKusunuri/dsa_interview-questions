from collections import Counter
from itertools import accumulate

def count_stable_subarrays(capacity: list[int]) -> int:
    prefix = [0, *accumulate(capacity)]
    waiting = Counter()
    total = 0
    for r, x in enumerate(capacity):
        if r >= 2:
            left = capacity[r - 2]
            waiting[left, prefix[r - 1] + left] += 1
            total += waiting[x, prefix[r]]
    return total
