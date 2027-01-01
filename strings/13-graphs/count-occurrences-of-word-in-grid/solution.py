def count_word_paths(grid: list[str], word: str) -> int:
    rows, cols = len(grid), len(grid[0])
    used: set = set()

    def dfs(r: int, c: int, i: int) -> int:
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in used or grid[r][c] != word[i]:
            return 0
        if i == len(word) - 1:
            return 1
        used.add((r, c))
        total = sum(dfs(r + dr, c + dc, i + 1) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        used.discard((r, c))
        return total

    return sum(dfs(r, c, 0) for r in range(rows) for c in range(cols))
