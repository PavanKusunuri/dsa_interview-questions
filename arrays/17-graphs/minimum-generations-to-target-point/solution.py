from itertools import combinations

def min_generations(points: list[list[int]], target: list[int]) -> int:
    known = set(map(tuple, points))
    goal = tuple(target)
    step = 0
    while goal not in known:
        made = {((a + d) // 2, (b + e) // 2, (c + f) // 2) for (a, b, c), (d, e, f) in combinations(known, 2)}
        if made <= known:
            return -1
        known |= made
        step += 1
    return step
