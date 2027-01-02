def minimum_cost(m: int, n: int, horizontalCut: list[int], verticalCut: list[int]) -> int:
    h = sorted(horizontalCut, reverse=True)
    v = sorted(verticalCut, reverse=True)
    i = j = total = 0
    while i < len(h) or j < len(v):
        if j == len(v) or (i < len(h) and h[i] >= v[j]):
            total += h[i] * (j + 1)
            i += 1
        else:
            total += v[j] * (i + 1)
            j += 1
    return total
