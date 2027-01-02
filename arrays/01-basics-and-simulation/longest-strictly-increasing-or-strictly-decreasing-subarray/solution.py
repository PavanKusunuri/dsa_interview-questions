from itertools import pairwise

def longest_monotonic_subarray(nums: list[int]) -> int:
    best = up = down = 1
    for a, b in pairwise(nums):
        up = up + 1 if b > a else 1
        down = down + 1 if b < a else 1
        best = max(best, up, down)
    return best
