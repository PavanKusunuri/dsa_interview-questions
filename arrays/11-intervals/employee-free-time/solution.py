def employee_free_time(schedule):
    # LeetCode passes Interval objects with .start and .end; the tests pass [start, end] pairs
    busy = sorted((i.start, i.end) if hasattr(i, "start") else tuple(i) for person in schedule for i in person)
    result = []
    reach = busy[0][1]
    for start, end in busy:
        if start > reach:
            result.append([reach, start])
        reach = max(reach, end)
    return result
