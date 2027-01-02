def check_straight_line(coordinates: list[list[int]]) -> bool:
    (x0, y0), (x1, y1) = coordinates[:2]
    return all((x1 - x0) * (y - y0) == (y1 - y0) * (x - x0) for x, y in coordinates)
