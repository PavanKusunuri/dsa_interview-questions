from heapq import heappush, heappop

def max_events(events: list[list[int]]) -> int:
    events = sorted(events)
    open_, i, day, attended = [], 0, 0, 0
    while i < len(events) or open_:
        if not open_:
            day = max(day, events[i][0])
        while i < len(events) and events[i][0] <= day:
            heappush(open_, events[i][1])
            i += 1
        while open_ and open_[0] < day:
            heappop(open_)
        if open_:
            heappop(open_)
            attended, day = attended + 1, day + 1
    return attended
