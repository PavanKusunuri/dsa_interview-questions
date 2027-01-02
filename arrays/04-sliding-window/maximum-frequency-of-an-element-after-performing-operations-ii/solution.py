from bisect import bisect_left, bisect_right
from collections import Counter

def max_frequency(nums: list[int], k: int, numOperations: int) -> int:
    s = sorted(nums)
    best = low = high = 0
    for t, same in Counter(s).items():
        low = bisect_left(s, t - k, low)
        high = bisect_right(s, t + k, high)
        best = max(best, min(high - low, same + numOperations))
    left = 0
    for right, x in enumerate(s):
        while x - s[left] > 2 * k:
            left += 1
        best = max(best, min(right - left + 1, numOperations))
    return best
