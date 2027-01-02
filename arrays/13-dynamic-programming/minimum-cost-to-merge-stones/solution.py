from itertools import accumulate

def merge_stones(stones: list[int], k: int) -> int:
    n = len(stones)
    if (n - 1) % (k - 1):
        return -1
    prefix = [0, *accumulate(stones)]
    best = [[0] * n for _ in range(n)]
    for length in range(k, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            best[i][j] = min(best[i][m] + best[m + 1][j] for m in range(i, j, k - 1))
            if (length - 1) % (k - 1) == 0:
                best[i][j] += prefix[j + 1] - prefix[i]
    return best[0][n - 1]
