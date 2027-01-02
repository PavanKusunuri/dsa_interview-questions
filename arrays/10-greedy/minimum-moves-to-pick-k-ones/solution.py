from itertools import accumulate
from math import inf

def minimum_moves(nums: list[int], k: int, maxChanges: int) -> int:
    run = longest = 0
    for x in nums:
        run = run + 1 if x else 0
        longest = max(longest, run)
    near = min(longest, 3, k)
    if near + maxChanges >= k:
        return max(0, near - 1) + 2 * (k - near)
    positions = [i for i, x in enumerate(nums) if x]
    prefix = [0, *accumulate(positions)]
    need = k - maxChanges
    best = inf
    for left in range(len(positions) - need + 1):
        mid = left + need // 2
        gather = prefix[left + need] - prefix[mid + need % 2] - (prefix[mid] - prefix[left])
        best = min(best, gather)
    return best + 2 * maxChanges
