def minimum_cost_convert_strings(source: str, target: str, original: list[str], changed: list[str],
                                 cost: list[int]) -> int:
    ids: dict[str, int] = {}
    for word in original + changed:
        ids.setdefault(word, len(ids))
    m, inf = len(ids), float("inf")
    dist = [[inf] * m for _ in range(m)]
    for a, b, w in zip(original, changed, cost):
        i, j = ids[a], ids[b]
        dist[i][j] = min(dist[i][j], w)
    for k in range(m):
        via = dist[k]
        for row in dist:
            first = row[k]
            if first == inf:
                continue
            for j in range(m):
                if first + via[j] < row[j]:
                    row[j] = first + via[j]
    lengths = sorted({len(w) for w in original})
    n = len(source)
    dp = [0] + [inf] * n
    for i in range(n):
        if dp[i] == inf:
            continue
        if source[i] == target[i]:
            dp[i + 1] = min(dp[i + 1], dp[i])
        for size in lengths:
            if i + size > n:
                break
            a, b = ids.get(source[i:i + size]), ids.get(target[i:i + size])
            if a is None or b is None:
                continue
            step = 0 if a == b else dist[a][b]
            dp[i + size] = min(dp[i + size], dp[i] + step)
    return -1 if dp[n] == inf else dp[n]
