def can_transform(start: str, result: str) -> bool:
    a = [(c, i) for i, c in enumerate(start) if c != "X"]
    b = [(c, i) for i, c in enumerate(result) if c != "X"]
    return len(a) == len(b) and all(
        c == d and (i >= j if c == "L" else i <= j)
        for (c, i), (d, j) in zip(a, b))
