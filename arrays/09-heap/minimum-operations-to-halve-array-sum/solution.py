from heapq import heapify, heapreplace

def halve_array(nums: list[int]) -> int:
    heap = [-x for x in nums]
    heapify(heap)
    need = sum(nums) / 2
    steps = 0
    while need > 0:
        half = -heap[0] / 2
        need -= half
        heapreplace(heap, -half)
        steps += 1
    return steps
