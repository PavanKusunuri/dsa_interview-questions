from heapq import heappush, heappop, heapify
from math import inf

def minimum_deviation(nums: list[int]) -> int:
    heap = [-(x * 2 if x % 2 else x) for x in nums]
    heapify(heap)
    low = -max(heap)
    best = inf
    while True:
        top = -heappop(heap)
        best = min(best, top - low)
        if top % 2:
            return best
        heappush(heap, -(top // 2))
        low = min(low, top // 2)
