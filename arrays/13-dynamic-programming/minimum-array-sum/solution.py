def min_array_sum(nums: list[int], k: int, op1: int, op2: int) -> int:
    best = [[0] * (op2 + 1) for _ in range(op1 + 1)]
    for x in nums:
        half = (x + 1) // 2
        choices = [(x, 0, 0), (half, 1, 0)]
        if x >= k:
            choices += [(x - k, 0, 1), ((x - k + 1) // 2, 1, 1)]
        if half >= k:
            choices.append((half - k, 1, 1))
        best = [
            [min(best[i - a][j - b] + value for value, a, b in choices if a <= i and b <= j) for j in range(op2 + 1)]
            for i in range(op1 + 1)
        ]
    return best[op1][op2]
