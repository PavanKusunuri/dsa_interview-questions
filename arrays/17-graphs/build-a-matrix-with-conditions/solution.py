def build_matrix(k: int, row_conditions: list[list[int]], col_conditions: list[list[int]]) -> list[list[int]]:
    def order(conditions):
        following = [[] for _ in range(k + 1)]
        waiting = [0] * (k + 1)
        for a, b in conditions:
            following[a].append(b)
            waiting[b] += 1
        ready = [v for v in range(1, k + 1) if not waiting[v]]
        for v in ready:
            for w in following[v]:
                waiting[w] -= 1
                if not waiting[w]:
                    ready.append(w)
        return ready

    rows, cols = order(row_conditions), order(col_conditions)
    if len(rows) < k or len(cols) < k:
        return []
    column = {v: i for i, v in enumerate(cols)}
    result = [[0] * k for _ in range(k)]
    for r, v in enumerate(rows):
        result[r][column[v]] = v
    return result
