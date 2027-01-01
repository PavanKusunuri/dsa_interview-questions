def count_cells(grid: list[list[str]], pattern: str) -> int:
    rows, cols, k = len(grid), len(grid[0]), len(pattern)
    fail, j = [0] * k, 0
    for i in range(1, k):
        while j and pattern[i] != pattern[j]:
            j = fail[j - 1]
        j += pattern[i] == pattern[j]
        fail[i] = j

    def covered(text: str) -> list[bool]:
        diff, j = [0] * (len(text) + 1), 0
        for i, c in enumerate(text):
            while j and c != pattern[j]:
                j = fail[j - 1]
            j += c == pattern[j]
            if j == k:
                diff[i - k + 1] += 1
                diff[i + 1] -= 1
                j = fail[j - 1]
        marks, depth = [], 0
        for d in diff[:-1]:
            depth += d
            marks.append(depth > 0)
        return marks

    across = covered("".join(c for row in grid for c in row))
    down = covered("".join(grid[r][c] for c in range(cols) for r in range(rows)))
    return sum(across[r * cols + c] and down[c * rows + r] for r in range(rows) for c in range(cols))
