def minimum_effort(tasks: list[list[int]]) -> int:
    need = 0
    for actual, minimum in sorted(tasks, key=lambda t: t[1] - t[0]):
        need = max(need + actual, minimum)
    return need
