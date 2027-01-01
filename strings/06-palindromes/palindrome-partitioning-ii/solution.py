def min_cut(s: str) -> int:
    n = len(s)
    cuts = list(range(-1, n))
    for center in range(2 * n - 1):
        left, right = center // 2, (center + 1) // 2
        while left >= 0 and right < n and s[left] == s[right]:
            cuts[right + 1] = min(cuts[right + 1], cuts[left] + 1)
            left -= 1
            right += 1
    return max(cuts[n], 0)
