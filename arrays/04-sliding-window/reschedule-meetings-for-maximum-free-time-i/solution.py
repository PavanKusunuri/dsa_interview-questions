def max_free_time(eventTime: int, k: int, startTime: list[int], endTime: list[int]) -> int:
    gaps = [s - e for s, e in zip([*startTime, eventTime], [0, *endTime])]
    window = best = sum(gaps[:k + 1])
    for i in range(k + 1, len(gaps)):
        window += gaps[i] - gaps[i - k - 1]
        best = max(best, window)
    return best
