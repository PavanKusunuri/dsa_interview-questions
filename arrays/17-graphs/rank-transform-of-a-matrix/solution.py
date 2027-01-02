from collections import defaultdict

def matrix_rank_transform(matrix: list[list[int]]) -> list[list[int]]:
    rows, cols = len(matrix), len(matrix[0])
    cells = defaultdict(list)
    for r, row in enumerate(matrix):
        for c, v in enumerate(row):
            cells[v].append((r, c))
    rank = [0] * (rows + cols)  # highest rank used in each row and column
    result = [[0] * cols for _ in range(rows)]
    for value in sorted(cells):
        parent = {}

        def find(x):
            while parent.setdefault(x, x) != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for r, c in cells[value]:
            parent[find(r)] = find(rows + c)
        top = defaultdict(int)
        for line in list(parent):
            root = find(line)
            top[root] = max(top[root], rank[line])
        for r, c in cells[value]:
            result[r][c] = rank[r] = rank[rows + c] = top[find(r)] + 1
    return result
