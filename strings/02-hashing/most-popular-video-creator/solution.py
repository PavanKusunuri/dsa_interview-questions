def most_popular_creator(creators: list[str], ids: list[str], views: list[int]) -> list[list[str]]:
    total: dict[str, int] = {}
    best: dict[str, tuple] = {}
    for creator, video, count in zip(creators, ids, views):
        total[creator] = total.get(creator, 0) + count
        candidate = (-count, video)
        if creator not in best or candidate < best[creator]:
            best[creator] = candidate
    top = max(total.values())
    return [[creator, best[creator][1]] for creator, t in total.items() if t == top]
