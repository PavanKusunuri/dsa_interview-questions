def beauty_sum(s: str) -> int:
    total = 0
    for i in range(len(s)):
        count: dict[str, int] = {}
        for c in s[i:]:
            count[c] = count.get(c, 0) + 1
            total += max(count.values()) - min(count.values())
    return total
