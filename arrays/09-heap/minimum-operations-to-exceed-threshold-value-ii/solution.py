from heapq import heappop, heapify, heapreplace

def min_operations(nums: list[int], k: int) -> int:
    heap = nums[:]
    heapify(heap)
    operations = 0
    while heap[0] < k:
        x = heappop(heap)
        heapreplace(heap, 2 * x + heap[0])
        operations += 1
    return operations
