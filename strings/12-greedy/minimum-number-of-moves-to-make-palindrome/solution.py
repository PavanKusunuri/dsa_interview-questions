def min_moves_to_make_palindrome(s: str) -> int:
    chars, moves = list(s), 0
    while chars:
        first = chars[0]
        j = len(chars) - 1
        while chars[j] != first:
            j -= 1
        if j == 0:
            moves += len(chars) // 2
        else:
            moves += len(chars) - 1 - j
            chars.pop(j)
        chars.pop(0)
    return moves
