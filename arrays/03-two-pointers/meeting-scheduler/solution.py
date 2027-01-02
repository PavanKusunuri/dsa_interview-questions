def min_available_duration(slots1, slots2, duration):
    a, b = sorted(slots1), sorted(slots2)
    i = j = 0
    while i < len(a) and j < len(b):
        start = max(a[i][0], b[j][0])
        if min(a[i][1], b[j][1]) - start >= duration:
            return [start, start + duration]
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return []
