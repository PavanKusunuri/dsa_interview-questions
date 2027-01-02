from itertools import pairwise
from math import inf

def max_value_after_reverse(nums: list[int]) -> int:
    total = gain = 0
    highest_low, lowest_high = -inf, inf
    for a, b in pairwise(nums):
        d = abs(a - b)
        total += d
        gain = max(gain, abs(nums[0] - b) - d, abs(nums[-1] - a) - d)
        highest_low = max(highest_low, min(a, b))
        lowest_high = min(lowest_high, max(a, b))
    return total + max(gain, 2 * (highest_low - lowest_high))
