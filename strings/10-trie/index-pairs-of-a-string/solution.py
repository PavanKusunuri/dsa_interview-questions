def index_pairs(text: str, words: list[str]) -> list[list[int]]:
    root: dict = {}
    for word in words:
        node = root
        for c in word:
            node = node.setdefault(c, {})
        node["$"] = True
    result = []
    for start in range(len(text)):
        node = root
        for end in range(start, len(text)):
            node = node.get(text[end])
            if node is None:
                break
            if "$" in node:
                result.append([start, end])
    return result
