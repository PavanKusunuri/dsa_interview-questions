def remove_covered_intervals(intervals: list[list[int]]) -> int:
    count = farthest = 0
    for _, end in sorted(intervals, key=lambda x: (x[0], -x[1])):
        if end > farthest:
            count, farthest = count + 1, end
    return count
