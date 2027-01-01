def num_similar_groups(strs: list[str]) -> int:
    parent = list(range(len(strs)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i, a in enumerate(strs):
        for j in range(i):
            if sum(x != y for x, y in zip(a, strs[j])) <= 2:
                parent[find(i)] = find(j)
    return sum(find(i) == i for i in range(len(strs)))
