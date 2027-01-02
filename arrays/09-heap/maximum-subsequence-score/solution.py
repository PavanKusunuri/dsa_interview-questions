from heapq import heappush, heappop

def max_score(nums1: list[int], nums2: list[int], k: int) -> int:
    heap, total, best = [], 0, 0
    for low, x in sorted(zip(nums2, nums1), reverse=True):
        heappush(heap, x)
        total += x
        if len(heap) > k:
            total -= heappop(heap)
        if len(heap) == k:
            best = max(best, total * low)
    return best
