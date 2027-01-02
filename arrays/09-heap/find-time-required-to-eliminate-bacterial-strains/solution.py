from heapq import heappush, heappop, heapify

def min_elimination_time(timeReq, splitTime):
    heap = timeReq[:]
    heapify(heap)
    while len(heap) > 1:
        heappop(heap)
        heappush(heap, heappop(heap) + splitTime)
    return heap[0]
