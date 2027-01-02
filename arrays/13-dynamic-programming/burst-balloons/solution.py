def max_coins(nums: list[int]) -> int:
    a = [1, *nums, 1]
    n = len(a)
    best = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for i in range(n - length):
            j = i + length
            best[i][j] = max(best[i][k] + best[k][j] + a[i] * a[k] * a[j] for k in range(i + 1, j))
    return best[0][n - 1]
