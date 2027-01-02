from heapq import heappush, heappop

def schedule_course(courses: list[list[int]]) -> int:
    taken, time = [], 0
    for duration, last in sorted(courses, key=lambda c: c[1]):
        heappush(taken, -duration)
        time += duration
        if time > last:
            time += heappop(taken)
    return len(taken)
