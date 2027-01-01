def min_reversals(s: str) -> int:
    if len(s) % 2:
        return -1
    opens = closes = 0
    for c in s:
        if c == "{":
            opens += 1
        elif opens:
            opens -= 1
        else:
            closes += 1
    return (opens + 1) // 2 + (closes + 1) // 2
