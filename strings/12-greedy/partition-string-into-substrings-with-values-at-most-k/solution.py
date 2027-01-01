def minimum_partition(s: str, k: int) -> int:
    parts, value = 1, 0
    for c in s:
        d = int(c)
        if d > k:
            return -1
        value = value * 10 + d
        if value > k:
            parts, value = parts + 1, d
    return parts
