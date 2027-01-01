def max_points_inside_square(points: list[list[int]], s: str) -> int:
    closest: dict[str, int] = {}
    limit = float("inf")
    for (x, y), tag in zip(points, s):
        d = max(abs(x), abs(y))
        if tag not in closest:
            closest[tag] = d
        else:
            limit = min(limit, max(closest[tag], d))
            closest[tag] = min(closest[tag], d)
    return sum(d < limit for d in closest.values())
