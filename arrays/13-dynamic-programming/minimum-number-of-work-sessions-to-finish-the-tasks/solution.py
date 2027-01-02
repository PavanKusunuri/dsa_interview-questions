def min_sessions(tasks: list[int], session_time: int) -> int:
    n = len(tasks)
    best = [(n + 1, 0)] * (1 << n)
    best[0] = (1, 0)
    for mask in range(1 << n):
        sessions, used = best[mask]
        for i in range(n):
            if not mask >> i & 1:
                if used + tasks[i] <= session_time:
                    candidate = (sessions, used + tasks[i])
                else:
                    candidate = (sessions + 1, tasks[i])
                if candidate < best[mask | 1 << i]:
                    best[mask | 1 << i] = candidate
    return best[-1][0]
