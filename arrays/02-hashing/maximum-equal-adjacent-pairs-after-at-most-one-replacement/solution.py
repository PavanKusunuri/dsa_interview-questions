from collections import Counter
from itertools import pairwise

def max_equal_adjacent_pairs(nums: list[int]) -> int:
    same = 0
    mixed = Counter()
    for a, b in pairwise(nums):
        if a == b:
            same += 1
        else:
            mixed[min(a, b), max(a, b)] += 1
    return same + max(mixed.values(), default=0)
