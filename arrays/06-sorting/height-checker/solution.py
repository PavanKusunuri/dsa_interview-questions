def height_checker(heights: list[int]) -> int:
    return sum(a != b for a, b in zip(heights, sorted(heights)))
