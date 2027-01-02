def min_increment_for_unique(nums: list[int]) -> int:
    moves, free = 0, 0
    for x in sorted(nums):
        free = max(free, x)
        moves += free - x
        free += 1
    return moves
