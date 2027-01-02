from itertools import pairwise

def smallest_range_i_i(nums: list[int], k: int) -> int:
    s = sorted(nums)
    best = s[-1] - s[0]
    for a, b in pairwise(s):
        best = min(best, max(s[-1] - k, a + k) - min(s[0] + k, b - k))
    return best
