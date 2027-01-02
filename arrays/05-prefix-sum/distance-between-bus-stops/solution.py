def distance_between_bus_stops(distance: list[int], start: int, destination: int) -> int:
    a, b = sorted((start, destination))
    one_way = sum(distance[a:b])
    return min(one_way, sum(distance) - one_way)
