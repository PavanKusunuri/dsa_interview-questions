from math import inf

def climb_stairs(n: int, costs: list[int]) -> int:
    one, two, three = 0, inf, inf
    for c in costs:
        one, two, three = c + min(one + 1, two + 4, three + 9), one, two
    return one
