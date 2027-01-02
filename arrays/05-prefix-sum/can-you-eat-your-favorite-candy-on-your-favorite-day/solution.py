from itertools import accumulate

def can_eat(candies_count: list[int], queries: list[list[int]]) -> list[bool]:
    p = [0, *accumulate(candies_count)]
    return [p[t] // cap <= day < p[t + 1] for t, day, cap in queries]
