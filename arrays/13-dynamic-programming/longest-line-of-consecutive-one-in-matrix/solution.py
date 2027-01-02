def longest_line(mat):
    run = {}
    best = 0
    for r, row in enumerate(mat):
        for c, v in enumerate(row):
            if v:
                for d, (dr, dc) in enumerate(((0, -1), (-1, 0), (-1, -1), (-1, 1))):
                    run[r, c, d] = run.get((r + dr, c + dc, d), 0) + 1
                    best = max(best, run[r, c, d])
    return best
