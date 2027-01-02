from bisect import bisect_left, bisect_right
from collections import Counter

def max_frequency(nums: list[int], k: int, numOperations: int) -> int:
    s = sorted(nums)
    count = Counter(s)
    best = left = 0
    for right, x in enumerate(s):
        while x - s[left] > 2 * k:
            left += 1
        best = max(best, min(right - left + 1, numOperations))
    for t, same in count.items():
        near = bisect_right(s, t + k) - bisect_left(s, t - k)
        best = max(best, min(near, same + numOperations))
    return best
