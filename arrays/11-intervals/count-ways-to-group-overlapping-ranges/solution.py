def count_ways(ranges: list[list[int]]) -> int:
    groups, end = 0, -1
    for start, stop in sorted(ranges):
        if start > end:
            groups += 1
        end = max(end, stop)
    return pow(2, groups, 10**9 + 7)
