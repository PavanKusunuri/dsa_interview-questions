from bisect import bisect_left
from itertools import accumulate

def find_maximum_length(nums: list[int]) -> int:
    n = len(nums)
    prefix = [0, *accumulate(nums)]
    earliest = [0] * (n + 2)
    length = [0] * (n + 1)
    cut = 0
    for i in range(1, n + 1):
        cut = max(cut, earliest[i])
        length[i] = length[cut] + 1
        after = bisect_left(prefix, 2 * prefix[i] - prefix[cut])
        earliest[after] = max(earliest[after], i)
    return length[n]
