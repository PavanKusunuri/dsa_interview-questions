def min_operations(initial: str, target: str) -> int:
    best = 0
    previous = [0] * (len(target) + 1)
    for c in initial:
        current = [0] * (len(target) + 1)
        for j, d in enumerate(target):
            if c == d:
                current[j + 1] = previous[j] + 1
                best = max(best, current[j + 1])
        previous = current
    return len(initial) + len(target) - 2 * best
