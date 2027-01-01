def min_length_after_removals(s: str) -> int:
    return abs(s.count("a") - s.count("b"))
