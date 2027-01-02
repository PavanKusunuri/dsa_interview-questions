def employee_free_time(schedule):
    # LeetCode passes and expects Interval objects; the tests use [start, end] pairs
    intervals = [i for person in schedule for i in person]
    objects = hasattr(intervals[0], "start")
    busy = sorted((i.start, i.end) if objects else tuple(i) for i in intervals)
    gaps = []
    reach = busy[0][1]
    for start, end in busy:
        if start > reach:
            gaps.append([reach, start])
        reach = max(reach, end)
    return [type(intervals[0])(a, b) for a, b in gaps] if objects else gaps
