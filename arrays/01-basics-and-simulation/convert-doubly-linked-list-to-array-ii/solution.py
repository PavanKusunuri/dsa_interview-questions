from itertools import pairwise

class Node:
    def __init__(self, val, prev=None, next=None):
        self.val, self.prev, self.next = val, prev, next


def to_array(node):
    # the tests pass {"values": [...], "start": index}
    if isinstance(node, dict):
        nodes = [Node(v) for v in node["values"]]
        for a, b in pairwise(nodes):
            a.next, b.prev = b, a
        node = nodes[node["start"]]
    while node.prev:
        node = node.prev
    result = []
    while node:
        result.append(node.val)
        node = node.next
    return result
