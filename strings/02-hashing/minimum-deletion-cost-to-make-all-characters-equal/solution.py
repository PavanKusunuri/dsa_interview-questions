from collections import defaultdict

def min_cost_equal_characters(s: str, cost: list[int]) -> int:
    total = defaultdict(int)
    for c, w in zip(s, cost):
        total[c] += w
    return sum(cost) - max(total.values())
