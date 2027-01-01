def modify_string(s: str) -> str:
    chars = list(s)
    for i, c in enumerate(chars):
        if c == "?":
            chars[i] = next(x for x in "abc" if x not in chars[max(0, i - 1):i + 2])
    return "".join(chars)
