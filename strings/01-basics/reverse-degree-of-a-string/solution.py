def reverse_degree(s: str) -> int:
    return sum((26 - (ord(c) - 97)) * i for i, c in enumerate(s, 1))
