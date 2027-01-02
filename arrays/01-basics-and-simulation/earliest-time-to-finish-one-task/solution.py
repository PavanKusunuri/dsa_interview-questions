def earliest_time(tasks: list[list[int]]) -> int:
    return min(s + t for s, t in tasks)
