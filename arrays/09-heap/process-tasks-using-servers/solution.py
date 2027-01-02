from heapq import heappush, heappop, heapify

def assign_tasks(servers: list[int], tasks: list[int]) -> list[int]:
    free = [(w, i) for i, w in enumerate(servers)]
    heapify(free)
    busy, result, time = [], [], 0
    for j, duration in enumerate(tasks):
        time = max(time, j)
        if not free and busy[0][0] > time:
            time = busy[0][0]
        while busy and busy[0][0] <= time:
            _, w, i = heappop(busy)
            heappush(free, (w, i))
        w, i = heappop(free)
        result.append(i)
        heappush(busy, (time + duration, w, i))
    return result
