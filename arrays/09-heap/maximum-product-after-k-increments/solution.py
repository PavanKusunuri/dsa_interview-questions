from heapq import heapify, heapreplace

def maximum_product(nums: list[int], k: int) -> int:
    heap = nums[:]
    heapify(heap)
    for _ in range(k):
        heapreplace(heap, heap[0] + 1)
    product = 1
    for x in heap:
        product = product * x % 1000000007
    return product
