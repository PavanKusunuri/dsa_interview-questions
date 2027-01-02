def count_ships(sea, top_right, bottom_left):
    # LeetCode passes a Sea object; the tests pass the list of ship positions
    if isinstance(sea, list):
        ships = sea

        def has_ships(high, low):
            return any(low[0] <= x <= high[0] and low[1] <= y <= high[1] for x, y in ships)
    else:
        def has_ships(high, low):
            return sea.hasShips(type(top_right)(*high), type(top_right)(*low))

    def point(p):
        return (p.x, p.y) if hasattr(p, "x") else tuple(p)

    def count(left, bottom, right, top):
        if left > right or bottom > top or not has_ships((right, top), (left, bottom)):
            return 0
        if left == right and bottom == top:
            return 1
        x, y = (left + right) // 2, (bottom + top) // 2
        return (count(left, bottom, x, y) + count(x + 1, bottom, right, y)
                + count(left, y + 1, x, top) + count(x + 1, y + 1, right, top))

    (right, top), (left, bottom) = point(top_right), point(bottom_left)
    return count(left, bottom, right, top)
