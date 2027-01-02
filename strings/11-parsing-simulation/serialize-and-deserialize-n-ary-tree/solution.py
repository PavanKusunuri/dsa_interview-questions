class Node:
    def __init__(self, val: int | None = None, children: list | None = None):
        self.val = val
        self.children = children if children is not None else []

def serialize(root: "Node | None") -> str:
    out: list[str] = []

    def write(node) -> None:
        children = node.children or []
        out.extend((str(node.val), str(len(children))))
        for child in children:
            write(child)

    if root:
        write(root)
    return " ".join(out)

def deserialize(data: str) -> "Node | None":
    if not data:
        return None
    tokens = iter(map(int, data.split()))

    def read() -> Node:
        value, count = next(tokens), next(tokens)
        return Node(value, [read() for _ in range(count)])

    return read()

class Codec:
    """The shape LeetCode expects."""

    def serialize(self, root: "Node | None") -> str:
        return serialize(root)

    def deserialize(self, data: str) -> "Node | None":
        return deserialize(data)

def round_trip(root: list | None) -> list | None:
    """Used by the tests, which write a node as [value, [children]]."""

    def build(item):
        return Node(item[0], [build(child) for child in item[1]])

    def flatten(node):
        return [node.val, [flatten(child) for child in node.children]]

    result = deserialize(serialize(build(root) if root else None))
    return flatten(result) if result else None
