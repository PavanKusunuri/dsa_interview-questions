def max_distance_after_changes(s: str, k: int) -> int:
    x = y = best = 0
    for i, c in enumerate(s, 1):
        x += (c == "E") - (c == "W")
        y += (c == "N") - (c == "S")
        best = max(best, min(i, abs(x) + abs(y) + 2 * k))
    return best
