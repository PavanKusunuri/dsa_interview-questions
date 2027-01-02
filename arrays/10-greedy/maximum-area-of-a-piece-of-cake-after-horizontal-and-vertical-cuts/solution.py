from itertools import pairwise

def max_area(h: int, w: int, horizontal_cuts: list[int], vertical_cuts: list[int]) -> int:
    def widest(size, cuts):
        return max(b - a for a, b in pairwise([0, *sorted(cuts), size]))

    return widest(h, horizontal_cuts) * widest(w, vertical_cuts) % (10**9 + 7)
