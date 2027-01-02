from bisect import bisect_right
from math import inf

def min_wasted_space(packages: list[int], boxes: list[list[int]]) -> int:
    s = sorted(packages)
    best = inf
    for supplier in boxes:
        sizes = sorted(supplier)
        if sizes[-1] < s[-1]:
            continue
        used = start = 0
        for size in sizes:
            end = bisect_right(s, size, start)
            used += size * (end - start)
            start = end
        best = min(best, used)
    return (best - sum(s)) % (10**9 + 7) if best < inf else -1
