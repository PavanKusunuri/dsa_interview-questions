def is_valid_shuffle(first: str, second: str, result: str) -> bool:
    return sorted(first + second) == sorted(result)
