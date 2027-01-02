from itertools import accumulate
from math import gcd

def max_gcd_sum(nums, k):
    prefix = [0, *accumulate(nums)]
    starts = {}
    best = 0
    for i, x in enumerate(nums):
        grown = {x: i}
        for g, start in starts.items():
            h = gcd(g, x)
            grown[h] = min(grown.get(h, i), start)
        starts = grown
        for g, start in starts.items():
            if i - start + 1 >= k:
                best = max(best, g * (prefix[i + 1] - prefix[start]))
    return best
