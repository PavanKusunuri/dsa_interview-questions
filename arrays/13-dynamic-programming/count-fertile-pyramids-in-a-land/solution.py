def count_pyramids(grid: list[list[int]]) -> int:
    def count(rows):
        total, below = 0, [0] * len(rows[0])
        for row in rows:
            current = [0] * len(row)
            for c, v in enumerate(row):
                if v:
                    current[c] = 1
                    if 0 < c < len(row) - 1:
                        current[c] += min(below[c - 1], below[c], below[c + 1])
                    total += current[c] - 1
            below = current
        return total

    return count(grid[::-1]) + count(grid)
