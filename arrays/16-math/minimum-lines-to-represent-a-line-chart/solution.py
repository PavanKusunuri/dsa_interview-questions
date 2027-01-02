from itertools import pairwise

def minimum_lines(stock_prices: list[list[int]]) -> int:
    lines = 0
    previous = (0, 0)
    for (x1, y1), (x2, y2) in pairwise(sorted(stock_prices)):
        dx, dy = x2 - x1, y2 - y1
        if not lines or dy * previous[0] != previous[1] * dx:
            lines += 1
        previous = (dx, dy)
    return lines
