def rabin_karp(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    if m == 0 or m > n:
        return []
    base, mod = 256, 1_000_000_007
    high = pow(base, m - 1, mod)
    target = window = 0
    for i in range(m):
        target = (target * base + ord(pattern[i])) % mod
        window = (window * base + ord(text[i])) % mod
    result = []
    for i in range(n - m + 1):
        if window == target and text[i:i + m] == pattern:
            result.append(i)
        if i + m < n:
            window = ((window - ord(text[i]) * high) * base + ord(text[i + m])) % mod
    return result
