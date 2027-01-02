def range_add_queries(n: int, queries: list[list[int]]) -> list[list[int]]:
    change = [[0] * (n + 1) for _ in range(n + 1)]
    for r1, c1, r2, c2 in queries:
        change[r1][c1] += 1
        change[r1][c2 + 1] -= 1
        change[r2 + 1][c1] -= 1
        change[r2 + 1][c2 + 1] += 1
    result, above = [], [0] * n
    for r in range(n):
        running = 0
        for c in range(n):
            running += change[r][c]
            above[c] += running
        result.append(above[:])
    return result
