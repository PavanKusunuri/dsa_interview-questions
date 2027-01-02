def maximum_white_tiles(tiles: list[list[int]], carpet_len: int) -> int:
    tiles = sorted(tiles)
    best = covered = right = 0
    for left, (start, end) in enumerate(tiles):
        limit = start + carpet_len - 1
        while right < len(tiles) and tiles[right][1] <= limit:
            covered += tiles[right][1] - tiles[right][0] + 1
            right += 1
        partial = max(0, limit - tiles[right][0] + 1) if right < len(tiles) else 0
        best = max(best, covered + partial)
        if right > left:
            covered -= end - start + 1
        else:
            right = left + 1
    return best
