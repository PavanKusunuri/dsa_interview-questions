from collections import defaultdict
from math import inf

def max_subarray_length(nums):
    where = defaultdict(list)
    for i, x in enumerate(nums):
        where[x].append(i)
    best = 0
    left = inf
    for x in sorted(where, reverse=True):
        if where[x][-1] > left:
            best = max(best, where[x][-1] - left + 1)
        left = min(left, where[x][0])
    return best
