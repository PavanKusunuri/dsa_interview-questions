from collections import deque

class TreeNode:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None

def serialize(root) -> str:
    if not root:
        return ""
    return " ".join(filter(None, (str(root.val), serialize(root.left), serialize(root.right))))

def deserialize(data: str):
    values = [int(x) for x in data.split()]
    i = 0

    def read(low, high):
        nonlocal i
        if i == len(values) or not low < values[i] < high:
            return None
        node = TreeNode(values[i])
        i += 1
        node.left = read(low, node.val)
        node.right = read(node.val, high)
        return node

    return read(float("-inf"), float("inf"))


class Codec:
    """The shape LeetCode expects."""

    def serialize(self, root) -> str:
        return serialize(root)

    def deserialize(self, data: str):
        return deserialize(data)

def build(values: list):
    if not values:
        return None
    root = TreeNode(values[0])
    queue, i = deque([root]), 1
    while i < len(values):
        node = queue.popleft()
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                child = TreeNode(values[i])
                setattr(node, side, child)
                queue.append(child)
            i += 1
    return root

def level_order(root) -> list:
    result, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        result.append(node.val if node else None)
        if node:
            queue.extend((node.left, node.right))
    while result and result[-1] is None:
        result.pop()
    return result

def round_trip_bst(values: list) -> list:
    return level_order(deserialize(serialize(build(values))))
