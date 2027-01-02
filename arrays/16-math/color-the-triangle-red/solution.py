def color_red(n):
    result = [[1, 1]]
    for step, row in enumerate(range(n, 1, -1)):
        kind = step % 4
        if kind == 0:
            result += [[row, j] for j in range(1, 2 * row, 2)]
        elif kind == 1:
            result.append([row, 2])
        elif kind == 2:
            result += [[row, j] for j in range(3, 2 * row, 2)]
        else:
            result.append([row, 1])
    return result
