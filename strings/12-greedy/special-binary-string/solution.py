def make_largest_special(s: str) -> str:
    parts, balance, start = [], 0, 0
    for i, c in enumerate(s):
        balance += 1 if c == "1" else -1
        if balance == 0:
            parts.append("1" + make_largest_special(s[start + 1:i]) + "0")
            start = i + 1
    return "".join(sorted(parts, reverse=True))
