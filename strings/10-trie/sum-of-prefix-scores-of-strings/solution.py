def sum_prefix_scores(words: list[str]) -> list[int]:
    root: dict = {}
    for word in words:
        node = root
        for c in word:
            node = node.setdefault(c, {})
            node["#"] = node.get("#", 0) + 1
    result = []
    for word in words:
        node, total = root, 0
        for c in word:
            node = node[c]
            total += node["#"]
        result.append(total)
    return result
