def good_days_to_rob_bank(security: list[int], time: int) -> list[int]:
    n = len(security)
    before, after = [0] * n, [0] * n
    for i in range(1, n):
        if security[i] <= security[i - 1]:
            before[i] = before[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if security[i] <= security[i + 1]:
            after[i] = after[i + 1] + 1
    return [i for i in range(n) if before[i] >= time and after[i] >= time]
