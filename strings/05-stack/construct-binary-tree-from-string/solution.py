import re

def str2tree(s: str) -> list:
    stack: list = []
    root = None
    for token in re.findall(r"-?\d+|\)", s):
        if token == ")":
            stack.pop()
            continue
        node = [int(token), None, None]
        if stack:
            parent = stack[-1]
            parent[1 if parent[1] is None else 2] = node
        else:
            root = node
        stack.append(node)
    result, queue = [], [root]
    for node in queue:
        result.append(node[0] if node else None)
        if node:
            queue.extend(node[1:])
    while result and result[-1] is None:
        result.pop()
    return result
