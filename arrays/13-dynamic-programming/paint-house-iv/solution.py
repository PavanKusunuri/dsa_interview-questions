def min_cost(n: int, cost: list[list[int]]) -> int:
    states = [(a, b) for a in range(3) for b in range(3) if a != b]
    best = dict.fromkeys(states, 0)
    for i in range(n // 2):
        best = {
            (a, b): cost[i][a] + cost[n - 1 - i][b]
            + min(value for (x, y), value in best.items() if i == 0 or (x != a and y != b))
            for a, b in states
        }
    return min(best.values())
