from math import isqrt

def min_number_of_seconds(mountainHeight: int, workerTimes: list[int]) -> int:
    low, high = 1, min(workerTimes) * mountainHeight * (mountainHeight + 1) // 2
    while low < high:
        mid = (low + high) // 2
        if sum((isqrt(1 + 8 * (mid // t)) - 1) // 2 for t in workerTimes) >= mountainHeight:
            high = mid
        else:
            low = mid + 1
    return low
