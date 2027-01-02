def min_max_game(nums: list[int]) -> int:
    row = nums[:]
    while len(row) > 1:
        row = [(max if i % 2 else min)(row[2 * i], row[2 * i + 1]) for i in range(len(row) // 2)]
    return row[0]
