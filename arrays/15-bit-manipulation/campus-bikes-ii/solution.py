from math import inf

def assign_bikes(workers, bikes):
    size = 1 << len(bikes)
    best = [inf] * size
    best[0] = 0
    answer = inf
    for mask in range(size):
        w = bin(mask).count("1")
        if w >= len(workers):
            answer = min(answer, best[mask])
            continue
        x, y = workers[w]
        for b, (p, q) in enumerate(bikes):
            if not mask >> b & 1:
                cost = best[mask] + abs(x - p) + abs(y - q)
                if cost < best[mask | 1 << b]:
                    best[mask | 1 << b] = cost
    return answer
