def find_minimum_time(tasks: list[list[int]]) -> int:
    on = [False] * 2001
    total = 0
    for start, end, duration in sorted(tasks, key=lambda task: task[1]):
        duration -= sum(on[start:end + 1])
        t = end
        while duration > 0:
            if not on[t]:
                on[t] = True
                duration -= 1
                total += 1
            t -= 1
    return total
