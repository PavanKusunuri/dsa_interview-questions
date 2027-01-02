from heapq import heappush, heappop, heapify

def find_crossing_time(n: int, k: int, time: list[list[int]]) -> int:
    order = sorted(range(k), key=lambda i: (time[i][0] + time[i][2], i))  # rank: higher is slower
    left = [-rank for rank in range(k)]
    heapify(left)
    right, picking, putting = [], [], []
    now, unsent, waiting = 0, n, n
    while True:
        while picking and picking[0][0] <= now:
            heappush(right, -heappop(picking)[1])
        while putting and putting[0][0] <= now:
            heappush(left, -heappop(putting)[1])
        if right:
            rank = -heappop(right)
            now += time[order[rank]][2]
            waiting -= 1
            if not waiting:
                return now
            heappush(putting, (now + time[order[rank]][3], rank))
        elif left and unsent:
            rank = -heappop(left)
            now += time[order[rank]][0]
            unsent -= 1
            heappush(picking, (now + time[order[rank]][1], rank))
        else:
            events = [picking[0][0]] if picking else []
            if putting and unsent:
                events.append(putting[0][0])
            now = min(events)
