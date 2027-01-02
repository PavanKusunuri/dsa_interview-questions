def count_pairs_of_connectable_servers(edges: list[list[int]], signalSpeed: int) -> list[int]:
    n = len(edges) + 1
    graph = [[] for _ in range(n)]
    for a, b, w in edges:
        graph[a].append((b, w))
        graph[b].append((a, w))
    result = []
    for root in range(n):
        seen = pairs = 0
        for child, weight in graph[root]:
            found = 0
            stack = [(child, root, weight)]
            while stack:
                node, parent, distance = stack.pop()
                found += distance % signalSpeed == 0
                stack += [(v, node, distance + w) for v, w in graph[node] if v != parent]
            pairs += seen * found
            seen += found
        result.append(pairs)
    return result
