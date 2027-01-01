def smallest_distinct_window(s: str) -> int:
    need = len(set(s))
    count: dict[str, int] = {}
    left, best = 0, len(s)
    for right, c in enumerate(s):
        count[c] = count.get(c, 0) + 1
        while len(count) == need:
            best = min(best, right - left + 1)
            count[s[left]] -= 1
            if not count[s[left]]:
                del count[s[left]]
            left += 1
    return best
