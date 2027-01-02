def find_maximal_uncovered_ranges(n, ranges):
    result = []
    free = 0
    for start, end in sorted(ranges):
        if start > free:
            result.append([free, start - 1])
        free = max(free, end + 1)
    if free < n:
        result.append([free, n - 1])
    return result
