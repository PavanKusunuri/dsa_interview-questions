def longest_balanced_any(s: str) -> int:
    best = 0
    for i in range(len(s)):
        count: dict[str, int] = {}
        most = 0
        for j in range(i, len(s)):
            c = s[j]
            count[c] = count.get(c, 0) + 1
            most = max(most, count[c])
            if most * len(count) == j - i + 1:
                best = max(best, j - i + 1)
    return best
