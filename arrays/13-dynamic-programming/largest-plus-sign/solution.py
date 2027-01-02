def order_of_largest_plus_sign(n: int, mines: list[list[int]]) -> int:
    zero = set(map(tuple, mines))
    arm = [[n] * n for _ in range(n)]
    for i in range(n):
        for order in (range(n), range(n - 1, -1, -1)):
            across = down = 0
            for j in order:
                across = 0 if (i, j) in zero else across + 1
                arm[i][j] = min(arm[i][j], across)
                down = 0 if (j, i) in zero else down + 1
                arm[j][i] = min(arm[j][i], down)
    return max(map(max, arm))
