def shortest_distance_after_queries(n: int, queries: list[list[int]]) -> list[int]:
    into = [[i - 1] if i else [] for i in range(n)]
    result = []
    for u, v in queries:
        into[v].append(u)
        distance = [0] * n
        for i in range(1, n):
            distance[i] = 1 + min(distance[j] for j in into[i])
        result.append(distance[-1])
    return result
