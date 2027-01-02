def lexicographically_smallest_string(s: str) -> str:
    n = len(s)

    def pairs(a: str, b: str) -> bool:
        return abs(ord(a) - ord(b)) in (1, 25)

    empty = [[i >= j for j in range(n + 1)] for i in range(n + 1)]
    for length in range(2, n + 1, 2):
        for i in range(n - length + 1):
            j = i + length
            empty[i][j] = any(pairs(s[i], s[k]) and empty[i + 1][k] and empty[k + 1][j]
                              for k in range(i + 1, j, 2))
    best = [""] * (n + 1)
    for i in range(n - 1, -1, -1):
        options = [s[i] + best[i + 1]]
        options += [best[j] for j in range(i + 2, n + 1, 2) if empty[i][j]]
        best[i] = min(options)
    return best[0]
