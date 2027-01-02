def remove_interval(intervals, to_be_removed):
    low, high = to_be_removed
    result = []
    for start, end in intervals:
        if start < low:
            result.append([start, min(end, low)])
        if end > high:
            result.append([max(start, high), end])
    return result
