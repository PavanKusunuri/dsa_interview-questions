from collections import defaultdict
from itertools import pairwise

def minimum_seconds(nums: list[int]) -> int:
    spots = defaultdict(list)
    for i, x in enumerate(nums):
        spots[x].append(i)
    n = len(nums)
    return min(max((b - a) // 2 for a, b in pairwise(p + [p[0] + n])) for p in spots.values())
