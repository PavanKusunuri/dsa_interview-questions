from heapq import heappush, heappop

def get_order(tasks: list[list[int]]) -> list[int]:
    arrival = sorted((start, length, i) for i, (start, length) in enumerate(tasks))
    result, ready, time, i = [], [], 0, 0
    while len(result) < len(tasks):
        if not ready:
            time = max(time, arrival[i][0])
        while i < len(arrival) and arrival[i][0] <= time:
            heappush(ready, arrival[i][1:])
            i += 1
        length, index = heappop(ready)
        time += length
        result.append(index)
    return result
