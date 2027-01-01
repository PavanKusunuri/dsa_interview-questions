def remove_digit(number: str, digit: str) -> str:
    return max(number[:i] + number[i + 1:] for i, c in enumerate(number) if c == digit)
