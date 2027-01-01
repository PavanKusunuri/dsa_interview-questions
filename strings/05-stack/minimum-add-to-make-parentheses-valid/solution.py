def min_add_to_make_valid(s: str) -> int:
    opens = closes = 0
    for c in s:
        if c == "(":
            opens += 1
        elif opens:
            opens -= 1
        else:
            closes += 1
    return opens + closes
