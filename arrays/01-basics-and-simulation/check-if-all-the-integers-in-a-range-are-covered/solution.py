def is_covered(ranges: list[list[int]], left: int, right: int) -> bool:
    return all(any(a <= x <= b for a, b in ranges) for x in range(left, right + 1))
