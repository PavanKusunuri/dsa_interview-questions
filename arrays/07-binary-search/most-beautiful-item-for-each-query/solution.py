from bisect import bisect_right
from itertools import accumulate

def maximum_beauty(items: list[list[int]], queries: list[int]) -> list[int]:
    items = sorted(items)
    prices = [p for p, _ in items]
    best = [0, *accumulate((b for _, b in items), max)]
    return [best[bisect_right(prices, q)] for q in queries]
