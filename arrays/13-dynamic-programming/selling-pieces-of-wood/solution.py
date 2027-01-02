def selling_wood(m: int, n: int, prices: list[list[int]]) -> int:
    best = [[0] * (n + 1) for _ in range(m + 1)]
    for h, w, price in prices:
        best[h][w] = price
    for h in range(1, m + 1):
        row = best[h]
        for w in range(1, n + 1):
            value = row[w]
            for cut in range(1, h // 2 + 1):
                value = max(value, best[cut][w] + best[h - cut][w])
            for cut in range(1, w // 2 + 1):
                value = max(value, row[cut] + row[w - cut])
            row[w] = value
    return row[n]
