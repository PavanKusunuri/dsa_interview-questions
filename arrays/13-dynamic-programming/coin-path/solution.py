from math import inf

def cheapest_jump(coins, max_jump):
    n = len(coins)
    cost = [inf] * n
    following = [-1] * n
    if coins[-1] >= 0:
        cost[-1] = coins[-1]
    for i in range(n - 2, -1, -1):
        if coins[i] < 0:
            continue
        for j in range(i + 1, min(n, i + max_jump + 1)):
            if coins[i] + cost[j] < cost[i]:
                cost[i], following[i] = coins[i] + cost[j], j
    if cost[0] == inf:
        return []
    path = [0]
    while path[-1] != n - 1:
        path.append(following[path[-1]])
    return [i + 1 for i in path]
