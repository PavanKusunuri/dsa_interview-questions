def min_flips_rotating(s: str) -> int:
    n = len(s)
    mismatch, best = 0, n
    for i in range(2 * n):
        mismatch += int(s[i % n]) != i % 2
        if i >= n:
            mismatch -= int(s[(i - n) % n]) != (i - n) % 2
        if i >= n - 1:
            best = min(best, mismatch, n - mismatch)
    return best
