def min_area(image, x, y):
    m, n = len(image), len(image[0])

    def first(low, high, test):
        while low < high:
            mid = (low + high) // 2
            if test(mid):
                high = mid
            else:
                low = mid + 1
        return low

    def row(r):
        return "1" in image[r]

    def col(c):
        return any(line[c] == "1" for line in image)

    top = first(0, x, row)
    bottom = first(x + 1, m, lambda r: not row(r))
    left = first(0, y, col)
    right = first(y + 1, n, lambda c: not col(c))
    return (bottom - top) * (right - left)
