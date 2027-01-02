def is_rectangle_cover(rectangles: list[list[int]]) -> bool:
    corners = set()
    area = 0
    for x1, y1, x2, y2 in rectangles:
        area += (x2 - x1) * (y2 - y1)
        corners ^= {(x1, y1), (x1, y2), (x2, y1), (x2, y2)}
    left, bottom = min(r[0] for r in rectangles), min(r[1] for r in rectangles)
    right, top = max(r[2] for r in rectangles), max(r[3] for r in rectangles)
    return (corners == {(left, bottom), (left, top), (right, bottom), (right, top)}
            and area == (right - left) * (top - bottom))
