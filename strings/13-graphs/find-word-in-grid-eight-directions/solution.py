def search_word_grid(grid: list[str], word: str) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    directions = [(dr, dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if dr or dc]

    def reads(r: int, c: int, dr: int, dc: int) -> bool:
        return all(0 <= r + i * dr < rows and 0 <= c + i * dc < cols
                   and grid[r + i * dr][c + i * dc] == ch
                   for i, ch in enumerate(word))

    return [[r, c] for r in range(rows) for c in range(cols)
            if any(reads(r, c, dr, dc) for dr, dc in directions)]
