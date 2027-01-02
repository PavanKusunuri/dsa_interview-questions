from math import inf

def maximum_sum(arr: list[int]) -> int:
    kept, dropped, best = -inf, -inf, -inf
    for x in arr:
        kept, dropped = max(kept + x, x), max(dropped + x, kept)
        best = max(best, kept, dropped)
    return best
