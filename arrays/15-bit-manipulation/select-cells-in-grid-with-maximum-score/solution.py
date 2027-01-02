from collections import defaultdict

def max_score(grid: list[list[int]]) -> int:
    rows_with = defaultdict(set)
    for r, row in enumerate(grid):
        for v in row:
            rows_with[v].add(r)
    best = {0: 0}
    for v, rows in rows_with.items():
        grown = dict(best)
        for mask, total in best.items():
            for r in rows:
                if not mask >> r & 1:
                    key = mask | 1 << r
                    grown[key] = max(grown.get(key, 0), total + v)
        best = grown
    return max(best.values())
