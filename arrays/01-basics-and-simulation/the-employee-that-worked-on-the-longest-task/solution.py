def hardest_worker(n: int, logs: list[list[int]]) -> int:
    start, best = 0, (0, 0)
    for worker, end in logs:
        best = min(best, (start - end, worker))
        start = end
    return best[1]
