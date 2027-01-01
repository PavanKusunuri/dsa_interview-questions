def alphabet_board_path(target: str) -> str:
    row = col = 0
    result = []
    for c in target:
        r, k = divmod(ord(c) - ord("a"), 5)
        result.append("U" * (row - r) + "L" * (col - k) + "D" * (r - row) + "R" * (k - col) + "!")
        row, col = r, k
    return "".join(result)
