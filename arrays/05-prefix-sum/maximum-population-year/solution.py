from itertools import accumulate

def maximum_population(logs: list[list[int]]) -> int:
    change = [0] * 101
    for birth, death in logs:
        change[birth - 1950] += 1
        change[death - 1950] -= 1
    alive = list(accumulate(change))
    return 1950 + alive.index(max(alive))
