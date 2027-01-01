def second_highest(s: str) -> int:
    digits = sorted({int(c) for c in s if c.isdigit()})
    return digits[-2] if len(digits) > 1 else -1
