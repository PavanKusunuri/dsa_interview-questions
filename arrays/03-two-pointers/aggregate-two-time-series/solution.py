from math import inf

def aggregate_time_series(series1: list[list[int]], series2: list[list[int]]) -> list[list[int]]:
    i = j = 0
    result = []
    while i < len(series1) or j < len(series2):
        a = series1[i] if i < len(series1) else [inf, 0]
        b = series2[j] if j < len(series2) else [inf, 0]
        time = min(a[0], b[0])
        result.append([time, a[1] + b[1]])
        i += a[0] == time
        j += b[0] == time
    return result
