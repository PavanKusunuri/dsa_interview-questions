def count_asterisks(s: str) -> int:
    return sum(piece.count("*") for piece in s.split("|")[::2])
