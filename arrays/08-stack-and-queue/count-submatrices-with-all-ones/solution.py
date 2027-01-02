def num_submat(mat: list[list[int]]) -> int:
    heights = [0] * len(mat[0])
    total = 0
    for row in mat:
        stack = []  # (column, height, count of rectangles ending there)
        for c, v in enumerate(row):
            heights[c] = heights[c] + 1 if v else 0
            while stack and stack[-1][1] >= heights[c]:
                stack.pop()
            previous, count = (stack[-1][0], stack[-1][2]) if stack else (-1, 0)
            count += heights[c] * (c - previous)
            stack.append((c, heights[c], count))
            total += count
    return total
