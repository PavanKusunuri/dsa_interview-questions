def has_same_digits_small(s: str) -> bool:
    digits = [int(c) for c in s]
    while len(digits) > 2:
        digits = [(a + b) % 10 for a, b in zip(digits, digits[1:])]
    return digits[0] == digits[1]
