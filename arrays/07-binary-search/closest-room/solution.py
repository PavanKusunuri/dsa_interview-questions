from bisect import bisect_left, insort

def closest_room(rooms: list[list[int]], queries: list[list[int]]) -> list[int]:
    rooms = sorted(rooms, key=lambda r: -r[1])
    ids, result, i = [], [-1] * len(queries), 0
    for q in sorted(range(len(queries)), key=lambda q: -queries[q][1]):
        preferred, size = queries[q]
        while i < len(rooms) and rooms[i][1] >= size:
            insort(ids, rooms[i][0])
            i += 1
        at = bisect_left(ids, preferred)
        near = ids[max(0, at - 1):at + 1]
        if near:
            result[q] = min(near, key=lambda x: (abs(x - preferred), x))
    return result
