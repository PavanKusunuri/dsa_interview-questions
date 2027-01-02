from heapq import heappush, heappop
from itertools import groupby

def find_max_sum(nums1: list[int], nums2: list[int], k: int) -> list[int]:
    result = [0] * len(nums1)
    heap, total = [], 0
    order = sorted(range(len(nums1)), key=nums1.__getitem__)
    for _, group in groupby(order, key=nums1.__getitem__):
        group = list(group)
        for i in group:
            result[i] = total
        for i in group:
            heappush(heap, nums2[i])
            total += nums2[i]
            if len(heap) > k:
                total -= heappop(heap)
    return result
