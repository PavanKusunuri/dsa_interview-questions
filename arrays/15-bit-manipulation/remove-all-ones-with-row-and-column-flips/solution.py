def remove_ones(grid):
    first = grid[0]
    inverse = [1 - v for v in first]
    return all(row == first or row == inverse for row in grid)
