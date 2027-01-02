def network_becomes_idle(edges: list[list[int]], patience: list[int]) -> int:
    graph = [[] for _ in patience]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    distance = [-1] * len(patience)
    distance[0] = 0
    order = [0]
    for node in order:
        for other in graph[node]:
            if distance[other] < 0:
                distance[other] = distance[node] + 1
                order.append(other)
    latest = 0
    for i in range(1, len(patience)):
        trip = 2 * distance[i]
        latest = max(latest, (trip - 1) // patience[i] * patience[i] + trip)
    return latest + 1
