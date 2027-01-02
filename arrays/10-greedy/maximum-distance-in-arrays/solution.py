def max_distance(arrays: list[list[int]]) -> int:
    low, high, best = arrays[0][0], arrays[0][-1], 0
    for row in arrays[1:]:
        best = max(best, row[-1] - low, high - row[0])
        low, high = min(low, row[0]), max(high, row[-1])
    return best
