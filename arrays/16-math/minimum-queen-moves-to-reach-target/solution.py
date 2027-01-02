def min_queen_moves(source: list[int], target: list[int]) -> int:
    dr, dc = abs(source[0] - target[0]), abs(source[1] - target[1])
    if not dr and not dc:
        return 0
    return 1 if not dr or not dc or dr == dc else 2
