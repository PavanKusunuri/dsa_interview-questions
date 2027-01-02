from heapq import heapify, heapreplace
from math import isqrt

def pick_gifts(gifts: list[int], k: int) -> int:
    heap = [-g for g in gifts]
    heapify(heap)
    for _ in range(k):
        heapreplace(heap, -isqrt(-heap[0]))
    return -sum(heap)
