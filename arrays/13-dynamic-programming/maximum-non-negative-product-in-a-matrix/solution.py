def max_product_path(grid: list[list[int]]) -> int:
    row = []
    for r, line in enumerate(grid):
        current = []
        for c, v in enumerate(line):
            options = []
            if r:
                options += row[c]
            if c:
                options += current[c - 1]
            products = [v * x for x in options] or [v]
            current.append((max(products), min(products)))
        row = current
    best = row[-1][0]
    return best % (10**9 + 7) if best >= 0 else -1
