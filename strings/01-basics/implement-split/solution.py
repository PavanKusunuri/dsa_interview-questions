def split(s: str, separator: str) -> list[str]:
    parts, start, i = [], 0, 0
    while i <= len(s) - len(separator):
        if s.startswith(separator, i):
            parts.append(s[start:i])
            i += len(separator)
            start = i
        else:
            i += 1
    parts.append(s[start:])
    return parts
