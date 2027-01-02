def insert(intervals: list[list[int]], new_interval: list[int]) -> list[list[int]]:
    start, end = new_interval
    before, after = [], []
    for a, b in intervals:
        if b < start:
            before.append([a, b])
        elif a > end:
            after.append([a, b])
        else:
            start, end = min(start, a), max(end, b)
    return before + [[start, end]] + after
