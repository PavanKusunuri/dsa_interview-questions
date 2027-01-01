def str_str(haystack: str, needle: str) -> int:
    if not needle:
        return 0
    fail = [0] * len(needle)
    for i in range(1, len(needle)):
        k = fail[i - 1]
        while k and needle[i] != needle[k]:
            k = fail[k - 1]
        fail[i] = k + (needle[i] == needle[k])
    k = 0
    for i, c in enumerate(haystack):
        while k and c != needle[k]:
            k = fail[k - 1]
        k += c == needle[k]
        if k == len(needle):
            return i - k + 1
    return -1
