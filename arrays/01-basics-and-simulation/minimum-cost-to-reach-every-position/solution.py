from itertools import accumulate

def min_costs(cost: list[int]) -> list[int]:
    return list(accumulate(cost, min))
