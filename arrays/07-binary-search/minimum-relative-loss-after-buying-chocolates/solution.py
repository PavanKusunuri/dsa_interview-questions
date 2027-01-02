from bisect import bisect_right
from itertools import accumulate

def minimum_relative_losses(prices, queries):
    a = sorted(prices)
    n = len(a)
    prefix = [0, *accumulate(a)]
    result = []
    for k, m in queries:
        cheap = bisect_right(a, k)
        low, high = max(0, m - (n - cheap)), min(m, cheap)
        while low < high:
            mid = (low + high) // 2
            # is taking one more cheap chocolate (instead of a dear one) still worth it?
            if a[mid] + a[n - m + mid] < 2 * k:
                low = mid + 1
            else:
                high = mid
        dear = m - low
        result.append(prefix[low] + 2 * k * dear - (prefix[n] - prefix[n - dear]))
    return result
