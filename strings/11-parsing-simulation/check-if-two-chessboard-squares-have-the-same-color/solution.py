def check_two_chessboards(coordinate1: str, coordinate2: str) -> bool:
    def colour(square: str) -> int:
        return (ord(square[0]) + int(square[1])) % 2

    return colour(coordinate1) == colour(coordinate2)
