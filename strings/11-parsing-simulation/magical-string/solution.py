def magical_string(n: int) -> int:
    s, read = [1, 2, 2], 2
    while len(s) < n:
        s += [3 - s[-1]] * s[read]
        read += 1
    return s[:n].count(1)
