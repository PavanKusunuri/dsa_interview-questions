def count_good_rectangles(rectangles: list[list[int]]) -> int:
    sides = [min(r) for r in rectangles]
    return sides.count(max(sides))
