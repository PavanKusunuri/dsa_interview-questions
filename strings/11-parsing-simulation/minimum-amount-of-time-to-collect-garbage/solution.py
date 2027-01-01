from itertools import accumulate

def garbage_collection(garbage: list[str], travel: list[int]) -> int:
    distance = [0, *accumulate(travel)]
    total = sum(map(len, garbage))
    for kind in "MPG":
        total += max((distance[i] for i, house in enumerate(garbage) if kind in house), default=0)
    return total
