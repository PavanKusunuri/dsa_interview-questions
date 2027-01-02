from heapq import heappush, heappop
from math import inf

def get_skyline(buildings: list[list[int]]) -> list[list[int]]:
    events = sorted([(l, -h, r) for l, r, h in buildings] + [(r, 0, 0) for _, r, _ in buildings])
    result, live = [[0, 0]], [(0, inf)]
    for x, height, right in events:
        while live[0][1] <= x:
            heappop(live)
        if height:
            heappush(live, (height, right))
        if result[-1][1] != -live[0][0]:
            result.append([x, -live[0][0]])
    return result[1:]
