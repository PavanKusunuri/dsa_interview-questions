def capture_forts(forts: list[int]) -> int:
    best, last = 0, -1
    for i, f in enumerate(forts):
        if f:
            if last >= 0 and forts[last] == -f:
                best = max(best, i - last - 1)
            last = i
    return best
