from heapq import heappush, heappop, heapify

def min_build_time(blocks, split):
    heap = blocks[:]
    heapify(heap)
    while len(heap) > 1:
        heappop(heap)
        heappush(heap, heappop(heap) + split)
    return heap[0]
