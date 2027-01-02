def is_boomerang(points: list[list[int]]) -> bool:
    (ax, ay), (bx, by), (cx, cy) = points
    return (bx - ax) * (cy - ay) != (cx - ax) * (by - ay)
