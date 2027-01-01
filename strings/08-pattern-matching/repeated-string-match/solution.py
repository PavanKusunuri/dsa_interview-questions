def repeated_string_match(a: str, b: str) -> int:
    times = -(-len(b) // len(a))
    for extra in (0, 1):
        if b in a * (times + extra):
            return times + extra
    return -1
