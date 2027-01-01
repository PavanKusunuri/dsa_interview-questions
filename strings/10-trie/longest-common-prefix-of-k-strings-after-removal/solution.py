def longest_common_prefix_after_removal(words: list[str], k: int) -> list[int]:
    root: dict = {"#": len(words)}
    for word in words:
        node = root
        for c in word:
            node = node.setdefault(c, {"#": 0})
            node["#"] += 1
    good = [0] * (max(map(len, words)) + 1)
    stack = [(root, 0)]
    while stack:
        node, depth = stack.pop()
        for c, child in node.items():
            if c != "#" and child["#"] >= k:
                good[depth + 1] += 1
                stack.append((child, depth + 1))
    deepest = max((d for d, count in enumerate(good) if count), default=0)
    result = []
    for word in words:
        if deepest > len(word):
            result.append(deepest)
            continue
        path, node = [root], root
        for c in word[:deepest]:
            node = node[c]
            path.append(node)
        d = deepest
        while d and good[d] == 1 and path[d]["#"] == k:
            d -= 1
        result.append(d)
    return result
