from math import inf

def min_side_jumps(obstacles: list[int]) -> int:
    cost = [1, 0, 1]
    for obstacle in obstacles:
        if obstacle:
            cost[obstacle - 1] = inf
        best = min(cost)
        for lane in range(3):
            if lane != obstacle - 1:
                cost[lane] = min(cost[lane], best + 1)
    return min(cost)
