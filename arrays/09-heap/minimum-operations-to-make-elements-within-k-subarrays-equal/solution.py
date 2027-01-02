from heapq import heappush, heappop
from math import inf

def min_operations(nums: list[int], x: int, k: int) -> int:
    n = len(nums)
    low, high = [], []
    side = [0] * n
    size = [0, 0]
    total = [0, 0]
    costs = []

    def clean(heap, limit):
        while heap and heap[0][1] <= limit:
            heappop(heap)

    def add(i, where):
        side[i] = where
        size[where] += 1
        total[where] += nums[i]
        heappush(high if where else low, (nums[i] if where else -nums[i], i))

    def move(source, limit):
        heap = high if source else low
        _, i = heappop(heap)
        size[source] -= 1
        total[source] -= nums[i]
        add(i, 1 - source)
        clean(heap, limit)

    for i, v in enumerate(nums):
        gone = i - x
        clean(low, gone - 1)
        add(i, 1 if size[0] and v > -low[0][0] else 0)
        if gone >= 0:
            size[side[gone]] -= 1
            total[side[gone]] -= nums[gone]
        clean(low, gone)
        clean(high, gone)
        while size[0] > size[1] + 1:
            move(0, gone)
        while size[0] < size[1]:
            move(1, gone)
        if i >= x - 1:
            median = -low[0][0]
            costs.append(median * size[0] - total[0] + total[1] - median * size[1])
    best = [0] * (n + 1)
    for _ in range(k):
        grown = [inf] * (n + 1)
        for i in range(x, n + 1):
            grown[i] = min(grown[i - 1], best[i - x] + costs[i - x])
        best = grown
    return best[n]
