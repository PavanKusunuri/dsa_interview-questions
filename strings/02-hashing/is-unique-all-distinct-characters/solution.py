def is_unique(s: str) -> bool:
    mask = 0
    for c in s:
        bit = 1 << (ord(c) - ord("a"))
        if mask & bit:
            return False
        mask |= bit
    return True
