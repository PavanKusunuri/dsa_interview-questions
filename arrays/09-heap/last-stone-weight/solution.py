from heapq import heappush, heappop, heapify

def last_stone_weight(stones: list[int]) -> int:
    heap = [-s for s in stones]
    heapify(heap)
    while len(heap) > 1:
        a, b = -heappop(heap), -heappop(heap)
        if a != b:
            heappush(heap, b - a)
    return -heap[0] if heap else 0
