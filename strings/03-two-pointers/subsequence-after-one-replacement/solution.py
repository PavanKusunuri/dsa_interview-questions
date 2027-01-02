def can_make_subsequence(s: str, t: str) -> bool:
    n = len(s)
    right = [-1] * (n + 1)
    right[n] = len(t)
    for i in range(n - 1, -1, -1):
        if right[i + 1] > 0:
            right[i] = t.rfind(s[i], 0, right[i + 1])
    left = 0
    for i in range(n):
        if right[i + 1] > left:
            return True
        found = t.find(s[i], left)
        if found < 0:
            return False
        left = found + 1
    return True
