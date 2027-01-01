def urlify(chars: list[str], true_length: int) -> None:
    write = true_length + 2 * chars[:true_length].count(" ")
    for read in range(true_length - 1, -1, -1):
        piece = "%20" if chars[read] == " " else chars[read]
        write -= len(piece)
        chars[write:write + len(piece)] = piece
