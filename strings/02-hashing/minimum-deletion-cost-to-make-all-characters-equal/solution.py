from collections import defaultdict

def min_cost(s: str, cost: list[int]) -> int:
    total = defaultdict(int)
    for c, w in zip(s, cost):
        total[c] += w
    return sum(cost) - max(total.values())
