def unhappy_friends(n: int, preferences: list[list[int]], pairs: list[list[int]]) -> int:
    rank = [{friend: i for i, friend in enumerate(p)} for p in preferences]
    partner = {}
    for x, y in pairs:
        partner[x], partner[y] = y, x
    return sum(any(rank[u][x] < rank[u][partner[u]] for u in preferences[x][:rank[x][partner[x]]])
               for x in range(n))
