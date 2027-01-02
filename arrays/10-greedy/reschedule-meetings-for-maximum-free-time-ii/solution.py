from heapq import nlargest

def max_free_time(eventTime: int, startTime: list[int], endTime: list[int]) -> int:
    gaps = [s - e for s, e in zip([*startTime, eventTime], [0, *endTime])]
    largest = nlargest(3, ((g, i) for i, g in enumerate(gaps)))
    best = 0
    for i, (start, end) in enumerate(zip(startTime, endTime)):
        length = end - start
        fits = any(g >= length for g, j in largest if j != i and j != i + 1)
        best = max(best, gaps[i] + gaps[i + 1] + (length if fits else 0))
    return best
