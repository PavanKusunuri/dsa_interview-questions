from bisect import bisect_left
from math import inf

def max_balanced_subsequence_sum(nums: list[int]) -> int:
    keys = sorted({x - i for i, x in enumerate(nums)})
    tree = [0] * (len(keys) + 1)
    best = -inf
    for i, x in enumerate(nums):
        at = bisect_left(keys, x - i) + 1
        j, before = at, 0
        while j:
            before = max(before, tree[j])
            j &= j - 1
        total = x + before
        best = max(best, total)
        while at <= len(keys):
            tree[at] = max(tree[at], total)
            at += at & -at
    return best
