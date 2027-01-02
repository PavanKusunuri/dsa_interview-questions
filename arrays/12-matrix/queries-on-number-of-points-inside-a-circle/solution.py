def count_points(points: list[list[int]], queries: list[list[int]]) -> list[int]:
    return [sum((a - x) ** 2 + (b - y) ** 2 <= r * r for a, b in points) for x, y, r in queries]
