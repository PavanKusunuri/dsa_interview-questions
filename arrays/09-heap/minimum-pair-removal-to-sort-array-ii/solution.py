from heapq import heappush, heappop, heapify
from itertools import pairwise

def minimum_pair_removal(nums: list[int]) -> int:
    a = nums[:]
    n = len(a)
    following = list(range(1, n + 1))
    previous = list(range(-1, n - 1))
    alive = [True] * n
    heap = [(a[i] + a[i + 1], i) for i in range(n - 1)]
    heapify(heap)
    bad = sum(x > y for x, y in pairwise(a))
    operations = 0
    while bad:
        total, i = heappop(heap)
        j = following[i] if alive[i] else n
        if j >= n or a[i] + a[j] != total:
            continue
        p, q = previous[i], following[j]
        bad -= a[i] > a[j]
        if p >= 0:
            bad -= a[p] > a[i]
        if q < n:
            bad -= a[j] > a[q]
        a[i] = total
        alive[j] = False
        following[i] = q
        if q < n:
            previous[q] = i
            bad += a[i] > a[q]
            heappush(heap, (a[i] + a[q], i))
        if p >= 0:
            bad += a[p] > a[i]
            heappush(heap, (a[p] + a[i], p))
        operations += 1
    return operations
