from math import inf

def count_groups(position: list[int], speed: list[int], distance: int) -> int:
    groups = 0
    ahead = inf
    for i in range(len(position) - 1, -1, -1):
        if i + 1 < len(position) and position[i + 1] - position[i] <= distance:
            continue
        if speed[i] <= ahead:
            groups += 1
            ahead = speed[i]
    return groups
