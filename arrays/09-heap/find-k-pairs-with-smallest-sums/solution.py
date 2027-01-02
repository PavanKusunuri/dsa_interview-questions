from heapq import heappush, heappop, heapify

def k_smallest_pairs(nums1: list[int], nums2: list[int], k: int) -> list[list[int]]:
    heap = [(a + nums2[0], i, 0) for i, a in enumerate(nums1[:k])]
    heapify(heap)
    result = []
    while heap and len(result) < k:
        _, i, j = heappop(heap)
        result.append([nums1[i], nums2[j]])
        if j + 1 < len(nums2):
            heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
    return result
