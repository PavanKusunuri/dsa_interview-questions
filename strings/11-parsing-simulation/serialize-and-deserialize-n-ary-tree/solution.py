def serialize(root: list | None) -> str:
    out: list[str] = []

    def write(node: list) -> None:
        value, children = node
        out.extend((str(value), str(len(children))))
        for child in children:
            write(child)

    if root:
        write(root)
    return " ".join(out)


def deserialize(data: str) -> list | None:
    if not data:
        return None
    tokens = iter(map(int, data.split()))

    def read() -> list:
        value, count = next(tokens), next(tokens)
        return [value, [read() for _ in range(count)]]

    return read()


def round_trip(root: list | None) -> list | None:
    return deserialize(serialize(root))
