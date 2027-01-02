def rectangle_area(rectangles: list[list[int]]) -> int:
    xs = sorted({x for r in rectangles for x in (r[0], r[2])})
    by_y = sorted(rectangles, key=lambda r: r[1])
    total = 0
    for left, right in zip(xs, xs[1:]):
        covered, top = 0, 0
        for x1, y1, x2, y2 in by_y:
            if x1 <= left and x2 >= right and y2 > top:
                covered += y2 - max(y1, top)
                top = y2
        total += covered * (right - left)
    return total % (10**9 + 7)
