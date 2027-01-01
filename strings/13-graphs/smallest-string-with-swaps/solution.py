from collections import defaultdict

def smallest_string_with_swaps(s: str, pairs: list[list[int]]) -> str:
    parent = list(range(len(s)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in pairs:
        parent[find(a)] = find(b)
    groups = defaultdict(list)
    for i in range(len(s)):
        groups[find(i)].append(i)
    result = [""] * len(s)
    for indices in groups.values():
        for i, c in zip(indices, sorted(s[i] for i in indices)):
            result[i] = c
    return "".join(result)
