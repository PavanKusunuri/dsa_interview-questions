from math import inf

def verify_preorder(preorder):
    stack = []
    low = -inf
    for x in preorder:
        if x < low:
            return False
        while stack and stack[-1] < x:
            low = stack.pop()
        stack.append(x)
    return True
