from math import inf

def find_minimum_time(strength):
    n = len(strength)
    cost = [[(s + k) // (k + 1) for k in range(n)] for s in strength]
    u, v = [0] * (n + 1), [0] * (n + 1)
    match, way = [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        match[0] = i
        column = 0
        slack = [inf] * (n + 1)
        used = [False] * (n + 1)
        while match[column]:
            used[column] = True
            row, delta, following = match[column], inf, 0
            for j in range(1, n + 1):
                if used[j]:
                    continue
                current = cost[row - 1][j - 1] - u[row] - v[j]
                if current < slack[j]:
                    slack[j], way[j] = current, column
                if slack[j] < delta:
                    delta, following = slack[j], j
            for j in range(n + 1):
                if used[j]:
                    u[match[j]] += delta
                    v[j] -= delta
                else:
                    slack[j] -= delta
            column = following
        while column:
            previous = way[column]
            match[column] = match[previous]
            column = previous
    return sum(cost[match[j] - 1][j - 1] for j in range(1, n + 1))
