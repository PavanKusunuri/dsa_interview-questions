def min_bishop_moves(source: list[int], target: list[int]) -> int:
    if sum(source) % 2 != sum(target) % 2:
        return -1
    return 1 if abs(source[0] - target[0]) == abs(source[1] - target[1]) else 2
