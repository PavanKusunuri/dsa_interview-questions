from collections import Counter

def num_tile_possibilities(tiles: str) -> int:
    count = Counter(tiles)

    def backtrack() -> int:
        total = 0
        for c in count:
            if count[c]:
                count[c] -= 1
                total += 1 + backtrack()
                count[c] += 1
        return total

    return backtrack()
