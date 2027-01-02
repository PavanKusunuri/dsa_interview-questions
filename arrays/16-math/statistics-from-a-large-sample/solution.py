from bisect import bisect_left
from itertools import accumulate

def sample_stats(count: list[int]) -> list[float]:
    size = sum(count)
    present = [v for v in range(256) if count[v]]
    totals = list(accumulate(count))
    median = (bisect_left(totals, (size + 1) // 2) + bisect_left(totals, size // 2 + 1)) / 2
    mean = sum(v * c for v, c in enumerate(count)) / size
    mode = max(range(256), key=count.__getitem__)
    return [present[0], present[-1], mean, median, mode]
