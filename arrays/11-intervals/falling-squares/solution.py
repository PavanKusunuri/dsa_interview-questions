def falling_squares(positions: list[list[int]]) -> list[int]:
    landed, result, best = [], [], 0
    for left, side in positions:
        right = left + side
        top = side + max((h for a, b, h in landed if a < right and left < b), default=0)
        landed.append((left, right, top))
        best = max(best, top)
        result.append(best)
    return result
