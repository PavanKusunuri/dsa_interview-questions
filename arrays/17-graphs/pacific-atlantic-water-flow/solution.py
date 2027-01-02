def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])

    def reach(starts):
        seen = set(starts)
        stack = list(seen)
        while stack:
            r, c = stack.pop()
            for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= i < rows and 0 <= j < cols and (i, j) not in seen and heights[i][j] >= heights[r][c]:
                    seen.add((i, j))
                    stack.append((i, j))
        return seen

    pacific = reach([(0, c) for c in range(cols)] + [(r, 0) for r in range(rows)])
    atlantic = reach([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows)])
    return [list(cell) for cell in sorted(pacific & atlantic)]
