from math import inf

def min_height_shelves(books: list[list[int]], shelf_width: int) -> int:
    best = [0] + [inf] * len(books)
    for i in range(1, len(books) + 1):
        width = height = 0
        for j in range(i - 1, -1, -1):
            width += books[j][0]
            if width > shelf_width:
                break
            height = max(height, books[j][1])
            best[i] = min(best[i], best[j] + height)
    return best[-1]
