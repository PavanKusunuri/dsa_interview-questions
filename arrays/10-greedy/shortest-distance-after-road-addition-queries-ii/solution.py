def shortest_distance_after_queries(n: int, queries: list[list[int]]) -> list[int]:
    following = list(range(1, n + 1))
    alive = n
    result = []
    for u, v in queries:
        if following[u] and following[u] < v:
            i = following[u]
            following[u] = v
            while i < v:
                following[i], i = 0, following[i]
                alive -= 1
        result.append(alive - 1)
    return result
