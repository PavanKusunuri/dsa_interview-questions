def root_count(edges: list[list[int]], guesses: list[list[int]], k: int) -> int:
    n = len(edges) + 1
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    guessed = {(u, v) for u, v in guesses}
    parent, order = [-1] * n, [0]
    for node in order:
        for other in graph[node]:
            if other != parent[node]:
                parent[other] = node
                order.append(other)
    score = [0] * n
    score[0] = sum((parent[v], v) in guessed for v in order[1:])
    for v in order[1:]:
        p = parent[v]
        score[v] = score[p] - ((p, v) in guessed) + ((v, p) in guessed)
    return sum(s >= k for s in score)
