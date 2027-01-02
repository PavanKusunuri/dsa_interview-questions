from heapq import heappush, heappop

def most_booked(n: int, meetings: list[list[int]]) -> int:
    free = list(range(n))
    busy = []
    used = [0] * n
    for start, end in sorted(meetings):
        while busy and busy[0][0] <= start:
            heappush(free, heappop(busy)[1])
        if free:
            room = heappop(free)
        else:
            finish, room = heappop(busy)
            end += finish - start
        used[room] += 1
        heappush(busy, (end, room))
    return used.index(max(used))
