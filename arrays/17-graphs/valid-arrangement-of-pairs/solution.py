from collections import Counter, defaultdict
from itertools import pairwise

def valid_arrangement(pairs: list[list[int]]) -> list[list[int]]:
    graph = defaultdict(list)
    balance = Counter()
    for a, b in pairs:
        graph[a].append(b)
        balance[a] += 1
        balance[b] -= 1
    start = next((v for v, d in balance.items() if d == 1), pairs[0][0])
    path, stack = [], [start]
    while stack:
        while graph[stack[-1]]:
            stack.append(graph[stack[-1]].pop())
        path.append(stack.pop())
    path.reverse()
    return [[a, b] for a, b in pairwise(path)]
