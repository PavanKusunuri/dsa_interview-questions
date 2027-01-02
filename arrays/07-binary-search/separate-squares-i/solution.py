def separate_squares(squares: list[list[int]]) -> float:
    events = []
    for _, y, side in squares:
        events.append((y, side))
        events.append((y + side, -side))
    events.sort()
    half = sum(side * side for _, _, side in squares) / 2
    area, width, previous = 0, 0, events[0][0]
    for y, change in events:
        grown = area + width * (y - previous)
        if grown >= half and width:
            return previous + (half - area) / width
        area, previous = grown, y
        width += change
    return float(previous)
