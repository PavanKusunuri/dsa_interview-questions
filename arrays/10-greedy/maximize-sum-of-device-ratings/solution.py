def max_ratings(units: list[list[int]]) -> int:
    if len(units[0]) == 1:
        return sum(row[0] for row in units)
    second = [sorted(row)[1] for row in units]
    return sum(second) - min(second) + min(map(min, units))
