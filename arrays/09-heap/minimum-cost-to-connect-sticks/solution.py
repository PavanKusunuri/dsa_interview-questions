from heapq import heappush, heappop, heapify

def connect_sticks(sticks):
    heap = sticks[:]
    heapify(heap)
    total = 0
    while len(heap) > 1:
        joined = heappop(heap) + heappop(heap)
        total += joined
        heappush(heap, joined)
    return total
