def min_energy(n: int, brightness: int, intervals: list[list[int]]) -> int:
    total, end = 0, -1
    for start, stop in sorted(intervals):
        if stop > end:
            total += stop - max(start, end + 1) + 1
            end = stop
    return total * ((brightness + 2) // 3)
