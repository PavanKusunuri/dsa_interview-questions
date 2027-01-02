def minimum_moves(arr):
    n = len(arr)
    best = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n + 1):
            if j - i == 1:
                best[i][j] = 1
                continue
            options = [best[i][k] + best[k][j] for k in range(i + 1, j)]
            if arr[i] == arr[j - 1]:
                options.append(max(1, best[i + 1][j - 1]))
            best[i][j] = min(options)
    return best[0][n]
