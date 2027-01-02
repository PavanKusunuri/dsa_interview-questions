def intersection_size_two(intervals: list[list[int]]) -> int:
    count, a, b = 0, -1, -1
    for start, end in sorted(intervals, key=lambda x: (x[1], -x[0])):
        if start > b:
            count, a, b = count + 2, end - 1, end
        elif start > a:
            count, a, b = count + 1, b, end
    return count
