from math import isqrt

def repair_cars(ranks: list[int], cars: int) -> int:
    low, high = 1, min(ranks) * cars * cars
    while low < high:
        mid = (low + high) // 2
        if sum(isqrt(mid // r) for r in ranks) >= cars:
            high = mid
        else:
            low = mid + 1
    return low
