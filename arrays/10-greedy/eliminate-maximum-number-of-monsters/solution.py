def eliminate_maximum(dist: list[int], speed: list[int]) -> int:
    arrivals = sorted((d + s - 1) // s for d, s in zip(dist, speed))
    for minute, arrival in enumerate(arrivals):
        if arrival <= minute:
            return minute
    return len(dist)
