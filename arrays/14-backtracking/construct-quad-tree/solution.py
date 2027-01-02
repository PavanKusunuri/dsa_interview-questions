class Node:
    def __init__(self, val, is_leaf, children=()):
        self.val, self.is_leaf = val, is_leaf
        self.children = children


def build(grid, r, c, size):
    if all(len(set(grid[i][c:c + size])) == 1 and grid[i][c] == grid[r][c] for i in range(r, r + size)):
        return Node(grid[r][c], 1)
    half = size // 2
    corners = ((r, c), (r, c + half), (r + half, c), (r + half, c + half))
    return Node(1, 0, [build(grid, i, j, half) for i, j in corners])


def serialize(root):
    """LeetCode's level-order [isLeaf, val] form, used by the tests."""
    result, queue = [], [root]
    for node in queue:
        if node is None:
            result.append(None)
            continue
        result.append([node.is_leaf, node.val])
        queue += node.children or [None] * 4
    while result and result[-1] is None:
        result.pop()
    return result


def construct(grid: list[list[int]]) -> list[list[int]]:
    return serialize(build(grid, 0, 0, len(grid)))
