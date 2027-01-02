from heapq import heappush, heappop

def max_removal(nums: list[int], queries: list[list[int]]) -> int:
    ordered = sorted(queries)
    available, active = [], []
    taken = used = 0
    for i, x in enumerate(nums):
        while taken < len(ordered) and ordered[taken][0] <= i:
            heappush(available, -ordered[taken][1])
            taken += 1
        while active and active[0] < i:
            heappop(active)
        while len(active) < x:
            if not available or -available[0] < i:
                return -1
            heappush(active, -heappop(available))
            used += 1
    return len(queries) - used
