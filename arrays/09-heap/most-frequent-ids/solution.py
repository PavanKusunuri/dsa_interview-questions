from collections import Counter
from heapq import heappush, heappop

def most_frequent_i_ds(nums: list[int], freq: list[int]) -> list[int]:
    count = Counter()
    heap, result = [], []
    for value, change in zip(nums, freq):
        count[value] += change
        heappush(heap, (-count[value], value))
        while -heap[0][0] != count[heap[0][1]]:
            heappop(heap)
        result.append(-heap[0][0])
    return result
