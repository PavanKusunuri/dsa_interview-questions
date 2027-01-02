from heapq import heappush, heappop

def find_maximized_capital(k: int, w: int, profits: list[int], capital: list[int]) -> int:
    locked = sorted(zip(capital, profits))
    open_, i = [], 0
    for _ in range(k):
        while i < len(locked) and locked[i][0] <= w:
            heappush(open_, -locked[i][1])
            i += 1
        if not open_:
            break
        w -= heappop(open_)
    return w
