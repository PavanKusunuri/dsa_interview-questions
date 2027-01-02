from bisect import bisect_left, insort
from heapq import heappush, heappop

def busiest_servers(k: int, arrival: list[int], load: list[int]) -> list[int]:
    free = list(range(k))
    busy = []
    count = [0] * k
    for i, (start, length) in enumerate(zip(arrival, load)):
        while busy and busy[0][0] <= start:
            insort(free, heappop(busy)[1])
        if not free:
            continue
        at = bisect_left(free, i % k)
        server = free.pop(at if at < len(free) else 0)
        count[server] += 1
        heappush(busy, (start + length, server))
    top = max(count)
    return [s for s, c in enumerate(count) if c == top]
