from heapq import heappush, heappop

def max_performance(n: int, speed: list[int], efficiency: list[int], k: int) -> int:
    heap, total, best = [], 0, 0
    for e, s in sorted(zip(efficiency, speed), reverse=True):
        heappush(heap, s)
        total += s
        if len(heap) > k:
            total -= heappop(heap)
        best = max(best, total * e)
    return best % (10**9 + 7)
