def distinct_points(s: str, k: int) -> int:
    step = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
    x = y = 0
    seen = set()
    for i, c in enumerate(s):
        x, y = x + step[c][0], y + step[c][1]
        if i >= k:
            x, y = x - step[s[i - k]][0], y - step[s[i - k]][1]
        if i >= k - 1:
            seen.add((x, y))
    return len(seen)
