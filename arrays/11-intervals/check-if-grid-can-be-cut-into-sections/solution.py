def check_valid_cuts(n: int, rectangles: list[list[int]]) -> bool:
    def blocks(low, high):
        count, end = 0, 0
        for start, stop in sorted((r[low], r[high]) for r in rectangles):
            if start >= end:
                count += 1
            end = max(end, stop)
        return count

    return blocks(0, 2) >= 3 or blocks(1, 3) >= 3
