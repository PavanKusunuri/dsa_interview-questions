def horspool(text: str, pattern: str) -> int:
    m = len(pattern)
    if m == 0:
        return 0
    shift = {c: m - 1 - i for i, c in enumerate(pattern[:-1])}
    i = 0
    while i + m <= len(text):
        if text[i:i + m] == pattern:
            return i
        i += shift.get(text[i + m - 1], m)
    return -1
