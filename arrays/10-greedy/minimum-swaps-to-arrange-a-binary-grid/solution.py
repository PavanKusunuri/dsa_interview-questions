def min_swaps(grid: list[list[int]]) -> int:
    n = len(grid)
    zeros = []
    for row in grid:
        count = 0
        while count < n and not row[n - 1 - count]:
            count += 1
        zeros.append(count)
    swaps = 0
    for i in range(n):
        j = next((j for j in range(i, n) if zeros[j] >= n - 1 - i), None)
        if j is None:
            return -1
        swaps += j - i
        zeros.insert(i, zeros.pop(j))
    return swaps
