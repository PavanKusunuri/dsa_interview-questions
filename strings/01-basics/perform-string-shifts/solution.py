def string_shift(s: str, shift: list[list[int]]) -> str:
    net = sum(amount if direction else -amount for direction, amount in shift) % len(s)
    return s[len(s) - net:] + s[:len(s) - net]
