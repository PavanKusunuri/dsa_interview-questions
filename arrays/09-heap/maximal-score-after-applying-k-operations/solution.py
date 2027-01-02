from heapq import heapify, heapreplace

def max_kelements(nums: list[int], k: int) -> int:
    heap = [-x for x in nums]
    heapify(heap)
    total = 0
    for _ in range(k):
        x = -heap[0]
        total += x
        heapreplace(heap, -((x + 2) // 3))
    return total
