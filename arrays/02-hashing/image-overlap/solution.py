from collections import Counter

def largest_overlap(img1: list[list[int]], img2: list[list[int]]) -> int:
    def ones(img):
        return [(r, c) for r, row in enumerate(img) for c, v in enumerate(row) if v]

    shifts = Counter((c - a, d - b) for a, b in ones(img1) for c, d in ones(img2))
    return max(shifts.values(), default=0)
