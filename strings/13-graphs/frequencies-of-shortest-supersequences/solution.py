from itertools import combinations

def supersequences(words: list[str]) -> list[list[int]]:
    letters = sorted(set("".join(words)))

    def acyclic(doubled: set) -> bool:
        graph = {c: [] for c in letters if c not in doubled}
        indegree = dict.fromkeys(graph, 0)
        for a, b in words:
            if a in graph and b in graph:
                graph[a].append(b)
                indegree[b] += 1
        queue = [c for c in graph if not indegree[c]]
        for c in queue:
            for d in graph[c]:
                indegree[d] -= 1
                if not indegree[d]:
                    queue.append(d)
        return len(queue) == len(graph)

    for size in range(len(letters) + 1):
        found = []
        for doubled in combinations(letters, size):
            if acyclic(set(doubled)):
                row = [0] * 26
                for c in letters:
                    row[ord(c) - 97] = 2 if c in doubled else 1
                found.append(row)
        if found:
            return found
    return []
