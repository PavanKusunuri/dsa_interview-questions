def is_interleave(s1: str, s2: str, s3: str) -> bool:
    n, m = len(s1), len(s2)
    if n + m != len(s3):
        return False
    row = [False] * (m + 1)
    for i in range(n + 1):
        for j in range(m + 1):
            if i == 0 and j == 0:
                row[j] = True
                continue
            from_s1 = i > 0 and row[j] and s1[i - 1] == s3[i + j - 1]
            from_s2 = j > 0 and row[j - 1] and s2[j - 1] == s3[i + j - 1]
            row[j] = from_s1 or from_s2
    return row[m]
