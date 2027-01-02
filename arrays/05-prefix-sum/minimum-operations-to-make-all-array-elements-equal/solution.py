from bisect import bisect_left
from itertools import accumulate

def min_operations(nums: list[int], queries: list[int]) -> list[int]:
    s = sorted(nums)
    prefix = [0, *accumulate(s)]
    result = []
    for q in queries:
        i = bisect_left(s, q)
        result.append(q * i - prefix[i] + prefix[-1] - prefix[i] - q * (len(s) - i))
    return result
