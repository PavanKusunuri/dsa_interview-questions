from collections import defaultdict
from itertools import pairwise

def count_special_integers(nums: list[int]) -> int:
    where = defaultdict(list)
    for i, x in enumerate(nums):
        where[x].append(i)
    return sum(len(p) >= 3 and len({b - a for a, b in pairwise(p)}) == 1 for p in where.values())
