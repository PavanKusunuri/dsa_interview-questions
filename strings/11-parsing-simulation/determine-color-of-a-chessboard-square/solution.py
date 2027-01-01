def square_is_white(coordinates: str) -> bool:
    return (ord(coordinates[0]) + int(coordinates[1])) % 2 == 1
