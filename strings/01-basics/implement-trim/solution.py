def trim(s: str) -> str:
    spaces = " \t\n\r\f\v"
    start, end = 0, len(s)
    while start < end and s[start] in spaces:
        start += 1
    while end > start and s[end - 1] in spaces:
        end -= 1
    return s[start:end]
