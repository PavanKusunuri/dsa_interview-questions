def min_rectangles_to_cover_points(points: list[list[int]], w: int) -> int:
    count, edge = 0, -1
    for x in sorted(x for x, _ in points):
        if x > edge:
            count, edge = count + 1, x + w
    return count
