from math import inf

def minimum_total_distance(robot: list[int], factory: list[list[int]]) -> int:
    robot = sorted(robot)
    best = [0] + [inf] * len(robot)
    for position, limit in sorted(factory):
        for i in range(len(robot), 0, -1):
            cost = 0
            for take in range(1, min(limit, i) + 1):
                cost += abs(robot[i - take] - position)
                best[i] = min(best[i], best[i - take] + cost)
    return best[-1]
