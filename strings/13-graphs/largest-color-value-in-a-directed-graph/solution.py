def largest_path_value(colors: str, edges: list[list[int]]) -> int:
    n = len(colors)
    graph, indegree = [[] for _ in range(n)], [0] * n
    for a, b in edges:
        graph[a].append(b)
        indegree[b] += 1
    count = [[0] * 26 for _ in range(n)]
    queue = [i for i in range(n) if not indegree[i]]
    best = 0
    for node in queue:
        c = ord(colors[node]) - ord("a")
        count[node][c] += 1
        best = max(best, count[node][c])
        for nxt in graph[node]:
            count[nxt] = list(map(max, count[nxt], count[node]))
            indegree[nxt] -= 1
            if not indegree[nxt]:
                queue.append(nxt)
    return best if len(queue) == n else -1
