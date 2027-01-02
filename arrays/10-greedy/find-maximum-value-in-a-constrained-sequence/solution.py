from math import inf

def find_max_val(n: int, restrictions: list[list[int]], diff: list[int]) -> int:
    a = [inf] * n
    for i, cap in restrictions:
        a[i] = cap
    a[0] = 0
    for i in range(1, n):
        a[i] = min(a[i], a[i - 1] + diff[i - 1])
    for i in range(n - 2, -1, -1):
        a[i] = min(a[i], a[i + 1] + diff[i])
    return max(a)
