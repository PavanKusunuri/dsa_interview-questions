def filter_occupied_intervals(occupiedIntervals: list[list[int]], freeStart: int, freeEnd: int) -> list[list[int]]:
    merged = []
    for start, end in sorted(occupiedIntervals):
        if merged and start <= merged[-1][1] + 1:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    result = []
    for start, end in merged:
        if start < freeStart:
            result.append([start, min(end, freeStart - 1)])
        if end > freeEnd:
            result.append([max(start, freeEnd + 1), end])
    return result
