from heapq import heappush, heappop
from math import inf

def mincost_to_hire_workers(quality: list[int], wage: list[int], k: int) -> float:
    best, total, heap = inf, 0, []
    for ratio, q in sorted((w / q, q) for q, w in zip(quality, wage)):
        heappush(heap, -q)
        total += q
        if len(heap) > k:
            total += heappop(heap)
        if len(heap) == k:
            best = min(best, total * ratio)
    return best
