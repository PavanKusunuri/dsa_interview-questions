def count_rotations(s: str, k: int) -> int:
    n = len(s)
    circle = sum(s[i] == s[i - 1] for i in range(n))
    return sum(circle - (s[i] == s[i - 1]) == k for i in range(n))
