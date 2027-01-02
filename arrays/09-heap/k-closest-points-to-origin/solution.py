from heapq import nsmallest

def k_closest(points: list[list[int]], k: int) -> list[list[int]]:
    return nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])
