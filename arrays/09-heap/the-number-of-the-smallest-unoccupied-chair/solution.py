from heapq import heappush, heappop

def smallest_chair(times: list[list[int]], target_friend: int) -> int:
    free, busy, used = [], [], 0
    for arrival, leaving, i in sorted((a, b, i) for i, (a, b) in enumerate(times)):
        while busy and busy[0][0] <= arrival:
            heappush(free, heappop(busy)[1])
        if free:
            chair = heappop(free)
        else:
            chair, used = used, used + 1
        if i == target_friend:
            return chair
        heappush(busy, (leaving, chair))
