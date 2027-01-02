def can_see_persons_count(heights: list[int]) -> list[int]:
    result, stack = [0] * len(heights), []
    for i in range(len(heights) - 1, -1, -1):
        while stack and stack[-1] < heights[i]:
            stack.pop()
            result[i] += 1
        result[i] += bool(stack)
        stack.append(heights[i])
    return result
