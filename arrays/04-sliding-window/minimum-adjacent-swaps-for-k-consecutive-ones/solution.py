from itertools import accumulate
from math import inf

def min_moves(nums: list[int], k: int) -> int:
    spots = [i for i, x in enumerate(nums) if x]
    shifted = [p - i for i, p in enumerate(spots)]
    prefix = [0, *accumulate(shifted)]
    best = inf
    for left in range(len(shifted) - k + 1):
        mid = left + k // 2
        median = shifted[mid]
        below = median * (mid - left) - (prefix[mid] - prefix[left])
        above = prefix[left + k] - prefix[mid + 1] - median * (left + k - mid - 1)
        best = min(best, below + above)
    return best
