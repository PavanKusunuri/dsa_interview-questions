def is_rotated_by_two(a: str, b: str) -> bool:
    if len(a) != len(b):
        return False
    shift = 2 % len(a) if a else 0
    return b in (a[shift:] + a[:shift], a[-shift:] + a[:-shift] if shift else a)
