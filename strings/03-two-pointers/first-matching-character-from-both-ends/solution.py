def first_matching_index(s: str) -> int:
    return next((i for i, (a, b) in enumerate(zip(s, reversed(s))) if a == b), -1)
