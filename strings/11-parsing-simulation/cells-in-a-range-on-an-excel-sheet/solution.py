def cells_in_range(s: str) -> list[str]:
    return [f"{chr(c)}{r}" for c in range(ord(s[0]), ord(s[3]) + 1) for r in range(int(s[1]), int(s[4]) + 1)]
