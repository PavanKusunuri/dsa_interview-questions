from heapq import heappush, heappop, heapify
from math import inf

def smallest_range(nums: list[list[int]]) -> list[int]:
    heap = [(row[0], i, 0) for i, row in enumerate(nums)]
    heapify(heap)
    high = max(row[0] for row in nums)
    best = [-inf, inf]
    while True:
        low, i, j = heappop(heap)
        if high - low < best[1] - best[0]:
            best = [low, high]
        if j + 1 == len(nums[i]):
            return best
        high = max(high, nums[i][j + 1])
        heappush(heap, (nums[i][j + 1], i, j + 1))
