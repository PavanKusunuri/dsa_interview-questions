from bisect import bisect_right

def max_value(events: list[list[int]], k: int) -> int:
    events = sorted(events)
    starts = [e[0] for e in events]
    following = [bisect_right(starts, e[1]) for e in events]
    best = [0] * (len(events) + 1)
    for _ in range(k):
        current = [0] * (len(events) + 1)
        for i in range(len(events) - 1, -1, -1):
            current[i] = max(current[i + 1], events[i][2] + best[following[i]])
        best = current
    return best[0]
