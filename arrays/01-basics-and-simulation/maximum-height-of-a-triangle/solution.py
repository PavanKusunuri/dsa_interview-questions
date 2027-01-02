def max_height_of_triangle(red: int, blue: int) -> int:
    def height(first, second):
        left = [first, second]
        row = 0
        while left[row % 2] >= row + 1:
            left[row % 2] -= row + 1
            row += 1
        return row

    return max(height(red, blue), height(blue, red))
