from math import inf

def min_cost_connect_points(points: list[list[int]]) -> int:
    cost = {i: inf for i in range(len(points))}
    cost[0] = 0
    total = 0
    while cost:
        i = min(cost, key=cost.get)
        total += cost.pop(i)
        x, y = points[i]
        for j in cost:
            cost[j] = min(cost[j], abs(points[j][0] - x) + abs(points[j][1] - y))
    return total
