def nearest_drone(drones: list[list[int]], target: list[int]) -> int:
    tx, ty = target
    options = []
    for i, (x, y, reach) in enumerate(drones):
        distance = abs(x - tx) + abs(y - ty)
        if distance <= reach:
            options.append((distance, i))
    return min(options)[1] if options else -1
