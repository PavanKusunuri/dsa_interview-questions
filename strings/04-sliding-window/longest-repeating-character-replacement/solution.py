def character_replacement(s: str, k: int) -> int:
    count: dict[str, int] = {}
    left = most = 0
    for right, c in enumerate(s):
        count[c] = count.get(c, 0) + 1
        most = max(most, count[c])
        if right - left + 1 - most > k:
            count[s[left]] -= 1
            left += 1
    return len(s) - left
