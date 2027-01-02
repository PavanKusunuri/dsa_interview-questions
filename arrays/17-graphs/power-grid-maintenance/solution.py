from collections import Counter, defaultdict

def process_queries(c: int, connections: list[list[int]], queries: list[list[int]]) -> list[int]:
    parent = list(range(c + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in connections:
        parent[find(u)] = find(v)
    members = defaultdict(list)
    for x in range(1, c + 1):
        members[find(x)].append(x)
    offline = set()
    pointer = Counter()
    result = []
    for kind, x in queries:
        if kind == 2:
            offline.add(x)
        elif x not in offline:
            result.append(x)
        else:
            root = find(x)
            grid = members[root]
            while pointer[root] < len(grid) and grid[pointer[root]] in offline:
                pointer[root] += 1
            result.append(grid[pointer[root]] if pointer[root] < len(grid) else -1)
    return result
