from bisect import bisect_left

def count_intersecting_intervals(intervals: list[list[int]]) -> int:
    ends = sorted(e for _, e in intervals)
    n = len(intervals)
    return n * (n - 1) // 2 - sum(bisect_left(ends, s) for s, _ in intervals)
