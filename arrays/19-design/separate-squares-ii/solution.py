def separate_squares(squares: list[list[int]]) -> float:
    xs = sorted({v for x, _, side in squares for v in (x, x + side)})
    index = {x: i for i, x in enumerate(xs)}
    leaves = len(xs) - 1
    count = [0] * (4 * leaves)
    covered = [0] * (4 * leaves)

    def update(node, low, high, left, right, change):
        if right <= low or high <= left:
            return
        if left <= low and high <= right:
            count[node] += change
        else:
            mid = (low + high) // 2
            update(2 * node, low, mid, left, right, change)
            update(2 * node + 1, mid, high, left, right, change)
        if count[node]:
            covered[node] = xs[high] - xs[low]
        elif high - low == 1:
            covered[node] = 0
        else:
            covered[node] = covered[2 * node] + covered[2 * node + 1]

    events = []
    for x, y, side in squares:
        events.append((y, 1, index[x], index[x + side]))
        events.append((y + side, -1, index[x], index[x + side]))
    events.sort()
    strips = []
    previous = events[0][0]
    total = 0
    for y, change, left, right in events:
        if y > previous and covered[1]:
            strips.append((previous, y, covered[1]))
            total += covered[1] * (y - previous)
        previous = y
        update(1, 0, leaves, left, right, change)
    area = 0
    for low, high, width in strips:
        grown = area + width * (high - low)
        if 2 * grown >= total:
            return low + (total - 2 * area) / (2 * width)
        area = grown
