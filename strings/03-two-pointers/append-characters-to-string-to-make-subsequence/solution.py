def append_characters(s: str, t: str) -> int:
    matched = 0
    for c in s:
        if matched < len(t) and c == t[matched]:
            matched += 1
    return len(t) - matched
