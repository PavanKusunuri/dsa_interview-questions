from heapq import heappush, heappop

def results_array(queries: list[list[int]], k: int) -> list[int]:
    heap, result = [], []
    for x, y in queries:
        heappush(heap, -(abs(x) + abs(y)))
        if len(heap) > k:
            heappop(heap)
        result.append(-heap[0] if len(heap) == k else -1)
    return result
