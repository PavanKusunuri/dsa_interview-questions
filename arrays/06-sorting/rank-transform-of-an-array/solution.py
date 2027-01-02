def array_rank_transform(arr: list[int]) -> list[int]:
    rank = {v: i for i, v in enumerate(sorted(set(arr)), 1)}
    return [rank[v] for v in arr]
