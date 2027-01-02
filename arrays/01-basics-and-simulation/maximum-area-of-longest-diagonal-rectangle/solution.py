def area_of_max_diagonal(dimensions: list[list[int]]) -> int:
    return max((l * l + w * w, l * w) for l, w in dimensions)[1]
