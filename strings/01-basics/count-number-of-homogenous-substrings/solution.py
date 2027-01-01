def count_homogenous(s: str) -> int:
    total = run = 0
    previous = ""
    for c in s:
        run = run + 1 if c == previous else 1
        previous = c
        total += run
    return total % (10**9 + 7)
