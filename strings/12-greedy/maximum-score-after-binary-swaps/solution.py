from heapq import heappop, heappush

def maximum_score_after_swaps(nums: list[int], s: str) -> int:
    heap: list[int] = []
    total = 0
    for value, c in zip(nums, s):
        heappush(heap, -value)
        if c == "1":
            total -= heappop(heap)
    return total
