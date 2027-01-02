def number_of_submatrices(grid: list[list[str]]) -> int:
    balance = [0] * len(grid[0])
    seen = [0] * len(grid[0])
    total = 0
    for row in grid:
        difference = xs = 0
        for c, v in enumerate(row):
            balance[c] += (v == "X") - (v == "Y")
            seen[c] += v == "X"
            difference += balance[c]
            xs += seen[c]
            total += difference == 0 and xs > 0
    return total
