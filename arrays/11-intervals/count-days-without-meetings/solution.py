def count_days(days: int, meetings: list[list[int]]) -> int:
    free = end = 0
    for start, stop in sorted(meetings):
        free += max(0, start - end - 1)
        end = max(end, stop)
    return free + days - end
