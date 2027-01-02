def flip_and_invert_image(image: list[list[int]]) -> list[list[int]]:
    return [[bit ^ 1 for bit in reversed(row)] for row in image]
