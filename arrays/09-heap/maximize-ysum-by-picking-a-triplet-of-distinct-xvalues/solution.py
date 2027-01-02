from heapq import nlargest

def max_sum_distinct_triplet(x: list[int], y: list[int]) -> int:
    best = {}
    for a, b in zip(x, y):
        best[a] = max(best.get(a, 0), b)
    return sum(nlargest(3, best.values())) if len(best) >= 3 else -1
