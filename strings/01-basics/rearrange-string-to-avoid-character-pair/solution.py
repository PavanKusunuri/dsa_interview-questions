def rearrange_string(s: str, x: str, y: str) -> str:
    return "".join(sorted(s, key=lambda c: (c != y) + (c == x)))
