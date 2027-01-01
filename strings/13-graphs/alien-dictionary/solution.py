from collections import deque

def alien_order(words: list[str]) -> str:
    graph = {c: set() for word in words for c in word}
    indegree = dict.fromkeys(graph, 0)
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y:
                if y not in graph[x]:
                    graph[x].add(y)
                    indegree[y] += 1
                break
        else:
            if len(a) > len(b):
                return ""
    queue = deque(sorted(c for c in indegree if not indegree[c]))
    order = []
    while queue:
        c = queue.popleft()
        order.append(c)
        for nxt in sorted(graph[c]):
            indegree[nxt] -= 1
            if not indegree[nxt]:
                queue.append(nxt)
    return "".join(order) if len(order) == len(graph) else ""
