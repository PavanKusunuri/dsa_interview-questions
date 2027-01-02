def finish_time(n: int, edges: list[list[int]], baseTime: list[int]) -> int:
    children = [[] for _ in range(n)]
    for u, v in edges:
        children[u].append(v)
    order = [0]
    for node in order:
        order += children[node]
    done = baseTime[:]
    for node in reversed(order):
        if children[node]:
            times = [done[c] for c in children[node]]
            done[node] += 2 * max(times) - min(times)
    return done[0]
