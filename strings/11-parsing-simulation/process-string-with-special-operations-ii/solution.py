def process_str(s: str, k: int) -> str:
    lengths, n = [], 0
    for c in s:
        if c == "*":
            n = max(0, n - 1)
        elif c == "#":
            n *= 2
        elif c != "%":
            n += 1
        lengths.append(n)
    if k >= n:
        return "."
    for i in range(len(s) - 1, -1, -1):
        c, n = s[i], lengths[i]
        if c == "#":
            if k >= n // 2:
                k -= n // 2
        elif c == "%":
            k = n - 1 - k
        elif c != "*" and k == n - 1:
            return c
    return "."
