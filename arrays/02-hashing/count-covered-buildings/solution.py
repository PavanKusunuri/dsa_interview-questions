from collections import defaultdict

def count_covered_buildings(n: int, buildings: list[list[int]]) -> int:
    rows, cols = defaultdict(list), defaultdict(list)
    for x, y in buildings:
        rows[x].append(y)
        cols[y].append(x)
    row_range = {x: (min(v), max(v)) for x, v in rows.items()}
    col_range = {y: (min(v), max(v)) for y, v in cols.items()}
    return sum(
        row_range[x][0] < y < row_range[x][1] and col_range[y][0] < x < col_range[y][1]
        for x, y in buildings
    )
