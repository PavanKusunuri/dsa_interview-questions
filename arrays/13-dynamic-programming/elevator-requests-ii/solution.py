from itertools import accumulate
from math import inf

def elevator_requests(n: int, start: int, requests: list[int]) -> int:
    wanted = set(requests)
    floors = sorted(wanted | {start})
    m, total = len(floors), len(wanted)
    count = [0, *accumulate(f in wanted for f in floors)]
    at = floors.index(start)
    left, right = [inf] * m, [inf] * m
    left[at] = right[at] = 0
    for width in range(1, m):
        grown_left, grown_right = [inf] * m, [inf] * m
        for i in range(max(0, at - width), min(at, m - 1 - width) + 1):
            j = i + width
            waiting = total - (count[j + 1] - count[i + 1])
            grown_left[i] = min(left[i + 1] + (floors[i + 1] - floors[i]) * waiting,
                                right[i + 1] + (floors[j] - floors[i]) * waiting)
            waiting = total - (count[j] - count[i])
            grown_right[i] = min(right[i] + (floors[j] - floors[j - 1]) * waiting,
                                 left[i] + (floors[j] - floors[i]) * waiting)
        left, right = grown_left, grown_right
    return min(left[0], right[0])
