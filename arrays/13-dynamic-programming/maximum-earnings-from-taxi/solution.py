from collections import defaultdict

def max_taxi_earnings(n: int, rides: list[list[int]]) -> int:
    ending = defaultdict(list)
    for start, end, tip in rides:
        ending[end].append((start, end - start + tip))
    best = [0] * (n + 1)
    for point in range(1, n + 1):
        best[point] = max([best[point - 1]] + [best[s] + pay for s, pay in ending.get(point, [])])
    return best[n]
