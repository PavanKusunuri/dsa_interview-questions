from math import inf

def elevator_requests(n: int, start: int, requests: list[list[int]]) -> int:
    m = len(requests)
    best = [[inf] * m for _ in range(1 << m)]
    for i, (arrival, floor) in enumerate(requests):
        best[1 << i][i] = max(arrival, abs(start - floor))
    for mask in range(1, 1 << m):
        for last, now in enumerate(best[mask]):
            if now == inf:
                continue
            here = requests[last][1]
            for i, (arrival, floor) in enumerate(requests):
                if mask >> i & 1:
                    continue
                reached = max(arrival, now + abs(here - floor))
                if reached < best[mask | 1 << i][i]:
                    best[mask | 1 << i][i] = reached
    return min(best[-1])
