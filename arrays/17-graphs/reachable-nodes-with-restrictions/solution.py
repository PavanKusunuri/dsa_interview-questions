def reachable_nodes(n: int, edges: list[list[int]], restricted: list[int]) -> int:
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = set(restricted) | {0}
    stack, count = [0], 0
    while stack:
        node = stack.pop()
        count += 1
        for other in graph[node]:
            if other not in seen:
                seen.add(other)
                stack.append(other)
    return count
