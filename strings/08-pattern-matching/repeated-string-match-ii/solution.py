def repeated_string_match(a: str, b: str, x: int, y: int) -> bool:
    copies = min(y, (len(a) + len(b)) // len(b) + 2)
    part = b * copies
    offset = (a * (len(part) // len(a) + 2)).find(part)
    return offset >= 0 and offset + y * len(b) <= x * len(a)
