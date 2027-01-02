from heapq import heappush, heappop

def max_sum(nums, threshold):
    items = sorted(zip(threshold, nums))
    heap = []
    i = total = 0
    step = 1
    while True:
        while i < len(items) and items[i][0] <= step:
            heappush(heap, -items[i][1])
            i += 1
        if not heap:
            return total
        total -= heappop(heap)
        step += 1
