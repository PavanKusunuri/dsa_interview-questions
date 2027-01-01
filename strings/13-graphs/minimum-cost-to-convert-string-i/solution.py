def minimum_cost_convert(source: str, target: str, original: list[str], changed: list[str], cost: list[int]) -> int:
    inf = float("inf")
    dist = [[0 if i == j else inf for j in range(26)] for i in range(26)]
    for a, b, w in zip(original, changed, cost):
        i, j = ord(a) - 97, ord(b) - 97
        dist[i][j] = min(dist[i][j], w)
    for k in range(26):
        for i in range(26):
            for j in range(26):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    total = sum(dist[ord(a) - 97][ord(b) - 97] for a, b in zip(source, target))
    return -1 if total == inf else total
