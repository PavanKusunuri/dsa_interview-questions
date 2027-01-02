def max_distance(moves: str) -> int:
    return (abs(moves.count("R") - moves.count("L"))
            + abs(moves.count("U") - moves.count("D"))
            + moves.count("_"))
