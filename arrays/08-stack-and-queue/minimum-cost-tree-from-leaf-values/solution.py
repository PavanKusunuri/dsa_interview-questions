from math import inf

def mct_from_leaf_values(arr: list[int]) -> int:
    stack, total = [inf], 0
    for x in arr:
        while stack[-1] <= x:
            small = stack.pop()
            total += small * min(stack[-1], x)
        stack.append(x)
    while len(stack) > 2:
        total += stack.pop() * stack[-1]
    return total
