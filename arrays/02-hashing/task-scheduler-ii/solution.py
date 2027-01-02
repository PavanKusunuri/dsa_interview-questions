def task_scheduler_i_i(tasks: list[int], space: int) -> int:
    ready, day = {}, 0
    for t in tasks:
        day = max(day + 1, ready.get(t, 0))
        ready[t] = day + space + 1
    return day
