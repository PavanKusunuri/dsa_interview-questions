from collections import Counter
from heapq import heappush, heappop

def mode_weight(nums, k):
    count = Counter()
    heap = []
    total = 0
    for i, x in enumerate(nums):
        count[x] += 1
        heappush(heap, (-count[x], x))
        if i >= k:
            old = nums[i - k]
            count[old] -= 1
            heappush(heap, (-count[old], old))
        if i >= k - 1:
            while -heap[0][0] != count[heap[0][1]]:
                heappop(heap)
            total += -heap[0][0] * heap[0][1]
    return total
