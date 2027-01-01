def max_score(s: str) -> int:
    zeros, ones, best = 0, s.count("1"), 0
    for c in s[:-1]:
        if c == "0":
            zeros += 1
        else:
            ones -= 1
        best = max(best, zeros + ones)
    return best
