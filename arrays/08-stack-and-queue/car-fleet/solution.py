def car_fleet(target: int, position: list[int], speed: list[int]) -> int:
    fleets, slowest = 0, 0.0
    for p, s in sorted(zip(position, speed), reverse=True):
        time = (target - p) / s
        if time > slowest:
            fleets, slowest = fleets + 1, time
    return fleets
