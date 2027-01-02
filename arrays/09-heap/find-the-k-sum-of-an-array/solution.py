from heapq import heappush, heappop

def k_sum(nums: list[int], k: int) -> int:
    best = sum(x for x in nums if x > 0)
    values = sorted(map(abs, nums))
    heap = [(values[0], 0)]
    taken = 0
    for _ in range(k - 1):
        taken, i = heappop(heap)
        if i + 1 < len(values):
            heappush(heap, (taken + values[i + 1], i + 1))
            heappush(heap, (taken + values[i + 1] - values[i], i + 1))
    return best - taken
