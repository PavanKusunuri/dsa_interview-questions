def min_swaps(s: str) -> int:
    opens = 0
    for c in s:
        if c == "[":
            opens += 1
        elif opens:
            opens -= 1
    return (opens + 1) // 2
