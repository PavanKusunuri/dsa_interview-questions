def min_operations(s1: str, s2: str) -> int:
    n = len(s1)
    pairs, covered = 0, -1
    for i in range(n):
        if s1[i] == "1" and s2[i] == "0" and i > covered:
            if n == 1:
                return -1
            pairs += 1
            covered = i + 1
    return s2.count("1") - s1.count("1") + 3 * pairs
