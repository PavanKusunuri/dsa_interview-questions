from collections import Counter

def count_black_blocks(m: int, n: int, coordinates: list[list[int]]) -> list[int]:
    blocks = Counter()
    for x, y in coordinates:
        for i in (x - 1, x):
            for j in (y - 1, y):
                if 0 <= i < m - 1 and 0 <= j < n - 1:
                    blocks[i, j] += 1
    result = [0] * 5
    for black in blocks.values():
        result[black] += 1
    result[0] = (m - 1) * (n - 1) - len(blocks)
    return result
