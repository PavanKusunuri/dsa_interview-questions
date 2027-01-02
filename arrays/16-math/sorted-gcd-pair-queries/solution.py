from bisect import bisect_right
from collections import Counter
from itertools import accumulate

def gcd_values(nums: list[int], queries: list[int]) -> list[int]:
    top = max(nums)
    count = Counter(nums)
    exact = [0] * (top + 1)
    for g in range(top, 0, -1):
        multiples = sum(count[x] for x in range(g, top + 1, g))
        exact[g] = multiples * (multiples - 1) // 2 - sum(exact[x] for x in range(2 * g, top + 1, g))
    prefix = list(accumulate(exact))
    return [bisect_right(prefix, q) for q in queries]
