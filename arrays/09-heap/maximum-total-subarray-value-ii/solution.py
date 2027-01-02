from heapq import heappop, heapify, heapreplace

def max_total_value(nums: list[int], k: int) -> int:
    n = len(nums)
    high, low = [nums], [nums]
    step = 1
    while 2 * step <= n:
        high.append(list(map(max, high[-1], high[-1][step:])))
        low.append(list(map(min, low[-1], low[-1][step:])))
        step *= 2

    def value(l, r):
        level = (r - l + 1).bit_length() - 1
        other = r - (1 << level) + 1
        return max(high[level][l], high[level][other]) - min(low[level][l], low[level][other])

    heap = [(-value(l, n - 1), l, n - 1) for l in range(n)]
    heapify(heap)
    total = 0
    for _ in range(k):
        v, l, r = heap[0]
        total -= v
        if r > l:
            heapreplace(heap, (-value(l, r - 1), l, r - 1))
        else:
            heappop(heap)
    return total
