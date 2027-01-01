def check_partitioning(s: str) -> bool:
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])
    return any(pal[0][i - 1] and pal[i][j - 1] and pal[j][n - 1]
               for i in range(1, n - 1) for j in range(i + 1, n))
