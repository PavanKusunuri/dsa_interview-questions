def cherry_pickup(grid: list[list[int]]) -> int:
    cols = len(grid[0])
    states = {(0, cols - 1): grid[0][0] + grid[0][-1]}
    for row in grid[1:]:
        following = {}
        for (a, b), total in states.items():
            for x in (a - 1, a, a + 1):
                for y in (b - 1, b, b + 1):
                    if 0 <= x < cols and 0 <= y < cols:
                        value = total + row[x] + (row[y] if x != y else 0)
                        if value > following.get((x, y), -1):
                            following[x, y] = value
        states = following
    return max(states.values())
