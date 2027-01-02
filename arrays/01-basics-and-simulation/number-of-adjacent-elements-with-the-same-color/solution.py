def color_the_array(n: int, queries: list[list[int]]) -> list[int]:
    colors = [0] * n
    pairs, result = 0, []
    for i, color in queries:
        near = [colors[j] for j in (i - 1, i + 1) if 0 <= j < n]
        if colors[i]:
            pairs -= near.count(colors[i])
        colors[i] = color
        pairs += near.count(color)
        result.append(pairs)
    return result
