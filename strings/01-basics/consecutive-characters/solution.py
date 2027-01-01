def max_power(s: str) -> int:
    best = run = 0
    previous = ""
    for c in s:
        run = run + 1 if c == previous else 1
        previous, best = c, max(best, run)
    return best
