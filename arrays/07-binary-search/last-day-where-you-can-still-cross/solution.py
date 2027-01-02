def latest_day_to_cross(row: int, col: int, cells: list[list[int]]) -> int:
    def can_cross(day):
        water = {(r - 1, c - 1) for r, c in cells[:day]}
        stack = [(0, c) for c in range(col) if (0, c) not in water]
        seen = set(stack)
        while stack:
            r, c = stack.pop()
            if r == row - 1:
                return True
            for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= i < row and 0 <= j < col and (i, j) not in water and (i, j) not in seen:
                    seen.add((i, j))
                    stack.append((i, j))
        return False

    low, high = 0, len(cells)
    while low < high:
        mid = (low + high + 1) // 2
        if can_cross(mid):
            low = mid
        else:
            high = mid - 1
    return low
