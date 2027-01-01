import re

def recover_from_preorder(traversal: str) -> list:
    stack: list = []
    for dashes, value in re.findall(r"(-*)(\d+)", traversal):
        del stack[len(dashes):]
        node = [int(value), None, None]
        if stack:
            parent = stack[-1]
            parent[1 if parent[1] is None else 2] = node
        stack.append(node)
    result, queue = [], [stack[0]]
    for node in queue:
        result.append(node[0] if node else None)
        if node:
            queue.extend(node[1:])
    while result[-1] is None:
        result.pop()
    return result
