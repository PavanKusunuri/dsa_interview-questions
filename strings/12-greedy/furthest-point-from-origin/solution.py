def furthest_distance_from_origin(moves: str) -> int:
    return abs(moves.count("L") - moves.count("R")) + moves.count("_")
