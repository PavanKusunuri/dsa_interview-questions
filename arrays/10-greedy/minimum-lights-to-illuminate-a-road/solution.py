from itertools import accumulate

def min_lights(lights: list[int]) -> int:
    n = len(lights)
    change = [0] * (n + 1)
    for i, v in enumerate(lights):
        if v:
            change[max(0, i - v)] += 1
            change[min(n, i + v + 1)] -= 1
    covered = list(accumulate(change))
    i = added = 0
    while i < n:
        if covered[i]:
            i += 1
        else:
            added += 1
            i += 3
    return added
