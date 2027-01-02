def can_remove_all(types: list[int], colors: list[int], groupSize: list[int]) -> bool:
    stack = []
    for kind, colour in zip(types, colors):
        if stack and stack[-1][0] == (kind, colour):
            stack[-1][1] += 1
        else:
            stack.append([(kind, colour), 1])
        if stack[-1][1] == groupSize[kind]:
            stack.pop()
    return not stack
