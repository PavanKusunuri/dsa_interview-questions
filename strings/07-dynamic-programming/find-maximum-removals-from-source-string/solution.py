def max_removals(source: str, pattern: str, target_indices: list[int]) -> int:
    targets = set(target_indices)
    m = len(pattern)
    dp = [0] + [float("inf")] * m
    for i, c in enumerate(source):
        cost = i in targets
        for j in range(m, 0, -1):
            if pattern[j - 1] == c:
                dp[j] = min(dp[j], dp[j - 1] + cost)
    return len(targets) - dp[m]
