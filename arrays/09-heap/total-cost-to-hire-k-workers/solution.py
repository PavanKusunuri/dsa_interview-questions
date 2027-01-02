from heapq import heappush, heappop

def total_cost(costs: list[int], k: int, candidates: int) -> int:
    i, j = 0, len(costs) - 1
    front, back = [], []
    total = 0
    for _ in range(k):
        while len(front) < candidates and i <= j:
            heappush(front, costs[i])
            i += 1
        while len(back) < candidates and i <= j:
            heappush(back, costs[j])
            j -= 1
        if front and (not back or front[0] <= back[0]):
            total += heappop(front)
        else:
            total += heappop(back)
    return total
