from heapq import heappush, heappop
from math import inf

def max_earnings(meetings: list[list[int]]) -> int:
    ready = best = -inf
    open_chains = []
    for start, end, revenue in sorted(meetings):
        while open_chains and open_chains[0][0] <= start:
            ready = max(ready, heappop(open_chains)[1])
        value = revenue - (end - start) + max(-start, ready)
        heappush(open_chains, (end, value))
        best = max(best, value + end)
    return best
