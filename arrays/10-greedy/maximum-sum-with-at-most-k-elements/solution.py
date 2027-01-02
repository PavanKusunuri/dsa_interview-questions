from heapq import nlargest

def max_sum(grid: list[list[int]], limits: list[int], k: int) -> int:
    pool = [v for row, limit in zip(grid, limits) for v in sorted(row, reverse=True)[:limit]]
    return sum(nlargest(k, pool))
