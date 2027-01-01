def last_substring(s: str) -> str:
    i, j, k = 0, 1, 0
    while j + k < len(s):
        if s[i + k] == s[j + k]:
            k += 1
            continue
        if s[i + k] < s[j + k]:
            i = max(j, i + k + 1)
            j = i + 1
        else:
            j += k + 1
        k = 0
    return s[i:]
