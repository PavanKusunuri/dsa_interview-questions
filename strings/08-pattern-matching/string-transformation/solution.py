def number_of_ways_to_transform(s: str, t: str, k: int) -> int:
    mod, n = 10**9 + 7, len(s)
    fail, j = [0] * n, 0
    for i in range(1, n):
        while j and t[i] != t[j]:
            j = fail[j - 1]
        j += t[i] == t[j]
        fail[i] = j
    matches, j = [], 0
    for i, c in enumerate(s + s[:-1]):
        while j and c != t[j]:
            j = fail[j - 1]
        j += c == t[j]
        if j == n:
            matches.append(i - n + 1)
            j = fail[j - 1]
    power, sign = pow(n - 1, k, mod), 1 if k % 2 == 0 else -1
    inverse = pow(n, mod - 2, mod)
    home = (power + sign * (n - 1)) * inverse % mod
    away = (power - sign) * inverse % mod
    return sum(home if shift == 0 else away for shift in matches) % mod
