def get_min_dist_sum(positions: list[list[int]]) -> float:
    def total(x, y):
        return sum(((x - a) ** 2 + (y - b) ** 2) ** 0.5 for a, b in positions)

    x = sum(a for a, _ in positions) / len(positions)
    y = sum(b for _, b in positions) / len(positions)
    best, step = total(x, y), 50.0
    while step > 1e-7:
        for dx, dy in ((step, 0), (-step, 0), (0, step), (0, -step), (step, step), (-step, -step), (step, -step), (-step, step)):
            value = total(x + dx, y + dy)
            if value < best - 1e-12:
                x, y, best = x + dx, y + dy, value
                break
        else:
            step /= 2
    return best
