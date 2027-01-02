def ways_to_reach_target(target: int, types: list[list[int]]) -> int:
    ways = [1] + [0] * target
    for count, marks in types:
        for t in range(target, marks - 1, -1):
            for used in range(1, min(count, t // marks) + 1):
                ways[t] = (ways[t] + ways[t - used * marks]) % (10**9 + 7)
    return ways[target]
