def find_minimum_operations(s1: str, s2: str, s3: str) -> int:
    common = 0
    for a, b, c in zip(s1, s2, s3):
        if not a == b == c:
            break
        common += 1
    return len(s1) + len(s2) + len(s3) - 3 * common if common else -1
