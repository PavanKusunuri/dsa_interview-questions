def rotate_the_box(box_grid: list[list[str]]) -> list[list[str]]:
    for row in box_grid:
        free = len(row) - 1
        for c in range(len(row) - 1, -1, -1):
            if row[c] == "*":
                free = c - 1
            elif row[c] == "#":
                row[c], row[free] = ".", "#"
                free -= 1
    return [list(column) for column in zip(*box_grid[::-1])]
