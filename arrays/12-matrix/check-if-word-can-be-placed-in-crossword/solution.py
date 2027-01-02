def place_word_in_crossword(board: list[list[str]], word: str) -> bool:
    def fits(slot, w):
        return len(slot) == len(w) and all(s in (" ", c) for s, c in zip(slot, w))

    lines = ["".join(row) for row in board] + ["".join(col) for col in zip(*board)]
    return any(fits(slot, word) or fits(slot, word[::-1]) for line in lines for slot in line.split("#"))
