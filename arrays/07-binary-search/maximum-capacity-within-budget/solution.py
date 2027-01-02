from bisect import bisect_left
from itertools import accumulate

def max_capacity(costs: list[int], capacity: list[int], budget: int) -> int:
    machines = sorted(zip(costs, capacity))
    prices = [c for c, _ in machines]
    top = [0, *accumulate((v for _, v in machines), max)]
    best = 0
    for i, (cost, value) in enumerate(machines):
        if cost >= budget:
            break
        best = max(best, value + top[bisect_left(prices, budget - cost, 0, i)])
    return best
