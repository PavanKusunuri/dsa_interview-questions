def max_partition_factor(points: list[list[int]]) -> int:
    n = len(points)
    if n == 2:
        return 0
    distance = [[abs(a - c) + abs(b - d) for c, d in points] for a, b in points]

    def two_colourable(limit):
        colour = [0] * n
        for start in range(n):
            if colour[start]:
                continue
            colour[start] = 1
            stack = [start]
            while stack:
                i = stack.pop()
                for j, d in enumerate(distance[i]):
                    if d < limit and j != i:
                        if not colour[j]:
                            colour[j] = -colour[i]
                            stack.append(j)
                        elif colour[j] == colour[i]:
                            return False
        return True

    values = sorted({d for i, row in enumerate(distance) for d in row[i + 1:]})
    low, high = 0, len(values) - 1
    while low < high:
        mid = (low + high + 1) // 2
        if two_colourable(values[mid]):
            low = mid
        else:
            high = mid - 1
    return values[low]
