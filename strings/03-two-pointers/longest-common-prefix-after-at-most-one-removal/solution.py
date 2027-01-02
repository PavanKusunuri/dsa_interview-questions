def longest_common_prefix(s: str, t: str) -> int:
    i = j = skipped = 0
    while i < len(s) and j < len(t):
        if s[i] == t[j]:
            i, j = i + 1, j + 1
        elif not skipped:
            i, skipped = i + 1, 1
        else:
            break
    return j
