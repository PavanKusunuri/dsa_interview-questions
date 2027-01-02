def find_min_moves(machines: list[int]) -> int:
    total, n = sum(machines), len(machines)
    if total % n:
        return -1
    target = total // n
    best = flow = 0
    for load in machines:
        flow += load - target
        best = max(best, abs(flow), load - target)
    return best
