def minimum_recolors(blocks: str, k: int) -> int:
    white = blocks[:k].count("W")
    best = white
    for i in range(k, len(blocks)):
        white += (blocks[i] == "W") - (blocks[i - k] == "W")
        best = min(best, white)
    return best
