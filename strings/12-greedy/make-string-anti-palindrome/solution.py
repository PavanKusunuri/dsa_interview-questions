def make_anti_palindrome(s: str) -> str:
    t = sorted(s)
    n = len(t)
    m = n // 2
    if t[m] == t[m - 1]:
        other = m
        while other < n and t[other] == t[m - 1]:
            other += 1
        i = m
        while i < n and t[i] == t[n - 1 - i]:
            if other >= n:
                return "-1"
            t[i], t[other] = t[other], t[i]
            i, other = i + 1, other + 1
    return "".join(t)
