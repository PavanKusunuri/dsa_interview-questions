def find_lus_length_pair(a: str, b: str) -> int:
    return -1 if a == b else max(len(a), len(b))
