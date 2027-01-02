def longest_palindromic_subsequence(s: str, k: int) -> int:
    n = len(s)
    below2: list = []
    below: list = [[0] * (k + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        row = [[0] * (k + 1) for _ in range(n + 1)]
        row[i] = [1] * (k + 1)
        for j in range(i + 1, n):
            gap = abs(ord(s[i]) - ord(s[j]))
            cost = min(gap, 26 - gap)
            cell = [max(a, b) for a, b in zip(below[j], row[j - 1])]
            inner = below[j - 1] if j - 1 >= i + 1 else [0] * (k + 1)
            for budget in range(cost, k + 1):
                cell[budget] = max(cell[budget], inner[budget - cost] + 2)
            row[j] = cell
        below = row
    return below[n - 1][k]
