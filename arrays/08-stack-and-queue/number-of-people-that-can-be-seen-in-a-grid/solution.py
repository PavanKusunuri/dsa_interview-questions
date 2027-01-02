def see_people(heights):
    m, n = len(heights), len(heights[0])
    result = [[0] * n for _ in range(m)]
    lines = [[(r, c) for c in range(n)] for r in range(m)] + [[(r, c) for r in range(m)] for c in range(n)]
    for line in lines:
        stack = []
        for r, c in reversed(line):
            h = heights[r][c]
            while stack and stack[-1] < h:
                stack.pop()
                result[r][c] += 1
            if stack:
                result[r][c] += 1
                if stack[-1] == h:
                    stack.pop()
            stack.append(h)
    return result
