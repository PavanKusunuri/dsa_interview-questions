def num_sub(s: str) -> int:
    run = total = 0
    for c in s:
        run = run + 1 if c == "1" else 0
        total += run
    return total % (10**9 + 7)
