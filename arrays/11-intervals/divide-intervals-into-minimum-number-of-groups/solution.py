def min_groups(intervals: list[list[int]]) -> int:
    starts = sorted(a for a, _ in intervals)
    ends = sorted(b for _, b in intervals)
    groups = done = 0
    for s in starts:
        if s > ends[done]:
            done += 1
        else:
            groups += 1
    return groups
