def num_magic_squares_inside(grid: list[list[int]]) -> int:
    def magic(r, c):
        square = [grid[i][c:c + 3] for i in range(r, r + 3)]
        if sorted(v for row in square for v in row) != list(range(1, 10)):
            return False
        lines = [*square, *zip(*square),
                 [square[i][i] for i in range(3)], [square[i][2 - i] for i in range(3)]]
        return all(sum(line) == 15 for line in lines)

    return sum(grid[r + 1][c + 1] == 5 and magic(r, c)
               for r in range(len(grid) - 2) for c in range(len(grid[0]) - 2))
