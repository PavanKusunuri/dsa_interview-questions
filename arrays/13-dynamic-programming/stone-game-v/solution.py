from itertools import accumulate

def stone_game_v(stone_value: list[int]) -> int:
    n = len(stone_value)
    p = [0, *accumulate(stone_value)]
    left = [[0] * n for _ in range(n)]   # best sum(i..k) + score(i..k) for k <= j
    right = [[0] * n for _ in range(n)]  # best sum(k..j) + score(k..j) for k >= i
    score = 0
    for i in range(n - 1, -1, -1):
        left[i][i] = right[i][i] = stone_value[i]
        mid = i
        for j in range(i + 1, n):
            total = p[j + 1] - p[i]
            while (p[mid + 1] - p[i]) * 2 < total:
                mid += 1
            score = 0
            if (p[mid + 1] - p[i]) * 2 == total:
                score = max(left[i][mid], right[mid + 1][j])
            else:
                if mid > i:
                    score = left[i][mid - 1]
                if mid < j:
                    score = max(score, right[mid + 1][j])
            left[i][j] = max(left[i][j - 1], total + score)
            right[i][j] = max(right[i + 1][j], total + score)
    return score if n > 1 else 0
