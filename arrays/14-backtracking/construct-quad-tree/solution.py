class Node:
    def __init__(self, val, isLeaf, topLeft=None, topRight=None, bottomLeft=None, bottomRight=None):
        self.val, self.isLeaf = val, isLeaf
        self.topLeft, self.topRight = topLeft, topRight
        self.bottomLeft, self.bottomRight = bottomLeft, bottomRight


def construct(grid: list[list[int]]) -> list[list[int]]:
    def build(r, c, size):
        if size == 1:
            return Node(grid[r][c], True)
        half = size // 2
        parts = [build(r, c, half), build(r, c + half, half),
                 build(r + half, c, half), build(r + half, c + half, half)]
        if all(p.isLeaf and p.val == parts[0].val for p in parts):
            return Node(parts[0].val, True)
        return Node(True, False, *parts)

    return build(0, 0, len(grid))
