def max_area(height: int, positions: list[int], directions: str) -> int:
    changes: dict[int, int] = {}
    slope = 0

    def turn(time: int, delta: int) -> None:
        changes[time] = changes.get(time, 0) + delta

    for p, d in zip(positions, directions):
        if d == "U":
            slope += 1
            turn(height - p, -2)
            turn(2 * height - p, 2)
        else:
            slope -= 1
            turn(p, 2)
            turn(p + height, -2)
    total = best = sum(positions)
    now = 0
    for time in sorted(changes):
        total += slope * (time - now)
        best = max(best, total)
        slope += changes[time]
        now = time
    return best
