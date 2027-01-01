from collections import Counter

def delete_duplicate_folder(paths: list[list[str]]) -> list[list[str]]:
    root: dict = {}
    for path in paths:
        node = root
        for name in path:
            node = node.setdefault(name, {})
    count, signature = Counter(), {}

    def serialise(node: dict) -> str:
        text = "".join(f"({name}{serialise(node[name])})" for name in sorted(node))
        signature[id(node)] = text
        if text:
            count[text] += 1
        return text

    serialise(root)
    result: list[list[str]] = []

    def collect(node: dict, path: list[str]) -> None:
        for name, child in node.items():
            if signature[id(child)] and count[signature[id(child)]] > 1:
                continue
            result.append(path + [name])
            collect(child, path + [name])

    collect(root, [])
    return result
