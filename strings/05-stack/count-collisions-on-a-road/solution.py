def count_collisions(directions: str) -> int:
    middle = directions.lstrip("L").rstrip("R")
    return len(middle) - middle.count("S")
