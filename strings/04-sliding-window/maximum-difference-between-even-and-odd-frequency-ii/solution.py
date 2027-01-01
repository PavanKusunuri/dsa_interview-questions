def max_difference_substring(s: str, k: int) -> int:
    n, best = len(s), float("-inf")
    for a in "01234":
        for b in "01234":
            if a == b:
                continue
            pa, pb = [0] * (n + 1), [0] * (n + 1)
            low = [float("inf")] * 4
            left = 0
            for right in range(1, n + 1):
                pa[right] = pa[right - 1] + (s[right - 1] == a)
                pb[right] = pb[right - 1] + (s[right - 1] == b)
                while left <= right - k and pb[right] - pb[left] >= 2:
                    key = (pa[left] & 1) * 2 + (pb[left] & 1)
                    low[key] = min(low[key], pa[left] - pb[left])
                    left += 1
                key = ((pa[right] & 1) ^ 1) * 2 + (pb[right] & 1)
                best = max(best, pa[right] - pb[right] - low[key])
    return int(best)
